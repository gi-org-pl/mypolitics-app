// Uploads the quiz bundles (`quiz-bundle-<slug>.json` in the folder of
// temporary quiz data) to the API. Without `--apply` it is a dry run: it
// builds every call it would make, checks each against the live OpenAPI
// description and against the API's current state with GET requests only,
// prints the plan and exits with 1 when a call would be refused. Nothing is
// written to the API in a dry run: the only function that sends a request
// refuses anything but GET unless `--apply` is given.
//
//   node scripts/quiz-bundles/migrate-bundles.mjs [slug ...]
//     [--api https://api.mypolitics.pl] [--owner-account <accountId>]
//     [--reuse-project <slug>=<projectId>] [--verbose]
//   MYPOLITICS_API_TOKEN=... node scripts/quiz-bundles/migrate-bundles.mjs --apply <slug ...>
//
// Two plans, by where the quiz is now:
//
// - A quiz that is not in the API (no `api-<slug>.json` beside its bundle):
//   a new project (or the one `--reuse-project` names), the survey with the
//   bundle's identifiers, its axes, its result sections, review and
//   publication, the project's latest survey, the app's slug.
// - A quiz the app reads from the API (`QUIZ_PROJECT_IDS`, with its export
//   `api-<slug>.json`): a new version of the live survey in its project
//   (`POST /survey/{id}/edit`, which needs the survey's owner, so the owner is
//   set first), then the bundle's changes on that draft - the orientations
//   whose data changed, the renamed axes (removed and added again with the
//   same identifier and place), the survey's images, the result sections -
//   review and publication (which retires the live version and moves its
//   slugs), the project's latest survey, the app's slug. The draft gets new
//   identifiers from the API; they are matched to the bundle's by kind and
//   name (orientations, categories) or by place (axes, questions). A change
//   to a question or a category is not made by this script: the plan reports
//   it as an error.
//
// `--apply` is disabled until #895 adds resuming a failed run and tests
// (see `main`). Once enabled, it needs explicit slugs and a token of an
// admin who is also a reviewer, and stops at the first refused call. It
// writes what it created (identifiers, the map of old to new identifiers) as
// JSON to stdout at the end, and after every step to the log file named by
// `--log`.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

import { QUIZ_PROJECT_IDS } from "../../src/constants/quiz.ts";

const DATA_FOLDER = "src/services/api/temporary-quiz-data";
const BUNDLE_PATTERN = /^quiz-bundle-(.+)\.json$/;
const DEFAULT_API = "https://api.mypolitics.pl";
const PUBLISH_REASON = "Migrated from the app's quiz bundle.";
const OWNER_REASON =
  "Owner of the migration, so that it can start a new version.";

// Fields the OpenAPI description lists as required that the API's validators
// do not require (read from the API's source on 2026-12-12: the project
// model has no validators on these, or `@IsOptional`).
const NOT_REALLY_REQUIRED = {
  CreateProjectRequest: [
    "surveys",
    "latestSurveyId",
    "totalSolvedSurveys",
    "createdAt",
  ],
};

// Properties the description documents with another schema than the one the
// API validates them with (read from the API's source on 2026-12-12): the
// categories of a new survey are documented as `OptimizedCategory` (id and
// weight) but validated as `CreateCategoryRequest`, which is `Category`
// (id, name and weight).
const VALIDATED_AS = {
  "CreateSurveyRequest.categories": "Category",
};

// --- Arguments -------------------------------------------------------------

const readArguments = (argv) => {
  const options = {
    api: DEFAULT_API,
    apply: false,
    verbose: false,
    ownerAccount: undefined,
    log: undefined,
    reuseProjects: {},
    slugs: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];

    if (value === "--apply") options.apply = true;
    else if (value === "--verbose") options.verbose = true;
    else if (value === "--api") options.api = argv[++index];
    else if (value === "--owner-account") options.ownerAccount = argv[++index];
    else if (value === "--log") options.log = argv[++index];
    else if (value === "--reuse-project") {
      const [slug, projectId] = argv[++index].split("=");

      options.reuseProjects[slug] = projectId;
    } else options.slugs.push(value);
  }

  options.api = options.api.replace(/\/+$/, "");

  return options;
};

// --- Data ------------------------------------------------------------------

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

const readQuizzes = () =>
  readdirSync(DATA_FOLDER).flatMap((name) => {
    const slug = BUNDLE_PATTERN.exec(name)?.[1];

    if (!slug) return [];

    const exportName = `api-${slug}.json`;
    const hasExport = readdirSync(DATA_FOLDER).includes(exportName);

    return [
      {
        slug,
        bundle: readJson(join(DATA_FOLDER, name)),
        apiExport: hasExport ? readJson(join(DATA_FOLDER, exportName)) : null,
      },
    ];
  });

// --- Requests --------------------------------------------------------------

const createClient = ({ api, apply, token }) => {
  const send = async (method, path, body) => {
    if (method !== "GET" && !apply) {
      throw new Error(`A dry run sends no ${method} (${path})`);
    }

    const response = await fetch(`${api}${path}`, {
      method,
      headers: {
        accept: "application/json",
        ...(body === undefined ? {} : { "content-type": "application/json" }),
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
      throw new Error(
        `${method} ${path} answered ${response.status}: ${text.slice(0, 500)}`,
      );
    }

    return data;
  };

  return { send, get: (path) => send("GET", path) };
};

// --- OpenAPI checks --------------------------------------------------------

const resolveRef = (spec, schema) =>
  schema?.$ref
    ? spec.components.schemas[schema.$ref.split("/").at(-1)]
    : schema;

const typeOf = (value) => {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number")
    return Number.isInteger(value) ? "integer" : "number";

  return typeof value;
};

// Checks a body against a schema of the description. What the API's
// validators refuse is an error: a missing required field, a field the
// schema does not have (the API forbids unknown fields), a value outside an
// enum or a length or count limit. A type that differs from the description
// is a warning: the description says `object` for many plain texts and an
// array of arrays for lists of identifiers, which the API takes as texts and
// lists of texts.
const validate = (spec, schema, value, path, issues, schemaName) => {
  const resolved = resolveRef(spec, schema);

  if (!resolved) return;

  const name = schema?.$ref ? schema.$ref.split("/").at(-1) : schemaName;

  for (const part of resolved.allOf ?? []) {
    validate(spec, part, value, path, issues, name);
  }

  if (resolved.oneOf) {
    const fits = resolved.oneOf.some((option) => {
      const found = [];

      validate(spec, option, value, path, found, name);

      return found.every(({ level }) => level !== "error");
    });

    if (!fits)
      issues.push({ level: "error", path, message: "fits no oneOf option" });

    return;
  }

  if (value === null) {
    if (!resolved.nullable && resolved.type && resolved.type !== "object") {
      issues.push({
        level: "warning",
        path,
        message: "null where not nullable",
      });
    }

    return;
  }

  if (resolved.enum && !resolved.enum.includes(value)) {
    issues.push({
      level: "error",
      path,
      message: `${JSON.stringify(value)} is not one of ${resolved.enum.join(", ")}`,
    });
  }

  const actual = typeOf(value);
  const expected = resolved.type;

  if (
    expected &&
    expected !== actual &&
    !(expected === "number" && actual === "integer")
  ) {
    issues.push({
      level: "warning",
      path: path.replace(/\[\d+\]/g, "[]"),
      message: `the description says ${expected}, the bundle has ${actual}`,
    });

    return;
  }

  if (actual === "string") {
    if (resolved.minLength !== undefined && value.length < resolved.minLength)
      issues.push({ level: "error", path, message: "shorter than minLength" });
    if (resolved.maxLength !== undefined && value.length > resolved.maxLength)
      issues.push({ level: "error", path, message: "longer than maxLength" });
  }

  if (actual === "number" || actual === "integer") {
    if (resolved.minimum !== undefined && value < resolved.minimum)
      issues.push({ level: "error", path, message: "below minimum" });
    if (resolved.maximum !== undefined && value > resolved.maximum)
      issues.push({ level: "error", path, message: "above maximum" });
  }

  if (actual === "array") {
    if (resolved.maxItems !== undefined && value.length > resolved.maxItems)
      issues.push({ level: "error", path, message: "more than maxItems" });
    if (resolved.minItems !== undefined && value.length < resolved.minItems)
      issues.push({ level: "error", path, message: "fewer than minItems" });

    value.forEach((item, index) =>
      validate(spec, resolved.items, item, `${path}[${index}]`, issues),
    );
  }

  if (actual === "object" && resolved.properties) {
    const optional = NOT_REALLY_REQUIRED[name] ?? [];

    for (const key of resolved.required ?? []) {
      if (!(key in value) && !optional.includes(key)) {
        issues.push({
          level: "error",
          path: `${path}.${key}`,
          message: "required, missing",
        });
      }
    }

    for (const [key, item] of Object.entries(value)) {
      if (!(key in resolved.properties)) {
        issues.push({
          level: "error",
          path: `${path}.${key}`,
          message: "not in the description: the API refuses unknown fields",
        });
      } else {
        const override = VALIDATED_AS[`${name}.${key}`];
        const property = override
          ? {
              ...resolved.properties[key],
              items: { $ref: `#/components/schemas/${override}` },
            }
          : resolved.properties[key];

        validate(spec, property, item, `${path}.${key}`, issues);
      }
    }
  }
};

// The operation of the description a call is made to: its path written with
// placeholders, as the description writes its paths.
const findOperation = (spec, method, template) => {
  const pattern = template.replace(/\{[^}]+\}/g, "{}");
  const entry = Object.entries(spec.paths).find(
    ([path]) => path.replace(/\{[^}]+\}/g, "{}") === pattern,
  );

  return entry?.[1]?.[method.toLowerCase()];
};

const checkStep = (spec, step) => {
  const operation = findOperation(spec, step.method, step.template);

  if (!operation) {
    return [
      {
        level: "error",
        path: "",
        message: `${step.method} ${step.template} is not in the description`,
      },
    ];
  }

  const issues = [];
  const schema = operation.requestBody?.content?.["application/json"]?.schema;

  if (step.body !== undefined && schema) {
    validate(spec, schema, step.body, "body", issues);
  }

  return issues;
};

// --- Plans -----------------------------------------------------------------

// A step: a call, its path template (for the description), a path made from
// what the earlier steps captured, a body made the same way, and what it
// captures from the reply.
const step = (method, template, options = {}) => ({
  method,
  template,
  path: options.path ?? (() => template),
  makeBody: options.body,
  capture: options.capture,
  note: options.note,
});

const withoutId = ({ id: _id, ...rest }) => rest;

const planNewQuiz = ({ slug, bundle }, options) => {
  const reusedProject = options.reuseProjects[slug];
  const steps = [];

  if (!reusedProject) {
    steps.push(
      step("POST", "/api/v1/project", {
        body: () => ({ ...bundle.project, type: bundle.survey.type }),
        capture: (reply, context) => {
          context.projectId = reply.id;
        },
      }),
    );
  }

  steps.push(
    step("POST", "/api/v1/survey", {
      body: (context) => ({
        ...bundle.survey,
        projectId: context.projectId,
      }),
      capture: (reply, context) => {
        context.surveyId = reply.id;
      },
    }),
    ...bundle.axes.map((axis, position) =>
      step("POST", "/api/v1/survey/{id}/axis", {
        path: (context) => `/api/v1/survey/${context.surveyId}/axis`,
        body: () => ({ ...axis, position }),
      }),
    ),
    ...bundle.resultSections.map((section) =>
      step("POST", "/api/v1/survey/{surveyId}/result-sections", {
        path: (context) => `/api/v1/survey/${context.surveyId}/result-sections`,
        body: () => section,
      }),
    ),
    ...publishSteps(slug),
  );

  return {
    kind: "new",
    steps,
    context: {
      projectId: reusedProject ?? "<new project>",
      surveyId: "<new survey>",
    },
  };
};

const publishSteps = (slug) => [
  step("PUT", "/api/v1/survey/{id}/status", {
    path: (context) => `/api/v1/survey/${context.surveyId}/status`,
    body: () => ({ status: "READY_FOR_REVIEW" }),
  }),
  step("PUT", "/api/v1/survey/{id}/status", {
    path: (context) => `/api/v1/survey/${context.surveyId}/status`,
    body: () => ({ status: "PUBLISHED", reason: PUBLISH_REASON }),
  }),
  step("PATCH", "/api/v1/project/{id}", {
    path: (context) => `/api/v1/project/${context.projectId}`,
    body: (context) => ({ latestSurveyId: context.surveyId }),
  }),
  step("PUT", "/api/v1/survey/{id}/slugs", {
    path: (context) => `/api/v1/survey/${context.surveyId}/slugs`,
    body: () => ({ slugs: [slug] }),
    note: "the app's slug; the API moves the live version's slugs on publication",
  }),
];

const sameJson = (first, second) =>
  JSON.stringify(first) === JSON.stringify(second);

// What the bundle of a quiz of the API changes over its export: orientations,
// axes and the survey's images, which this script carries over, and
// questions or categories, which it does not.
const diffApiQuiz = (bundle, apiExport) => {
  const language = apiExport.project.defaultLanguage;
  const live = apiExport.surveys[language];
  const liveOrientations = new Map(live.orientations.map((o) => [o.id, o]));
  const liveAxes = new Map(live.axis.map((axis) => [axis.id, axis]));
  const unsupported = [];

  const orientations = bundle.survey.orientations.filter((orientation) => {
    const current = liveOrientations.get(orientation.id);

    if (!current) {
      unsupported.push(
        `orientation ${orientation.id} is not in the live survey`,
      );

      return false;
    }

    return (
      orientation.generalName[language] !== current.generalName ||
      orientation.description[language] !==
        (current.description ?? current.generalName) ||
      (orientation.explanation?.[language] ?? null) !== current.explanation ||
      orientation.color !== current.color ||
      orientation.logoUrl !== current.logoUrl ||
      (orientation.avatar ?? null) !== current.avatar ||
      !sameJson(orientation.linkedOrientations, current.linkedOrientations)
    );
  });

  const axes = bundle.axes.filter((axis) => {
    const current = liveAxes.get(axis.id);

    if (!current) {
      unsupported.push(`axis ${axis.id} is not in the live survey`);

      return false;
    }

    return (
      axis.name !== current.name ||
      axis.description !== current.description ||
      axis.type !== current.type ||
      !sameJson(axis.positiveOrientations, current.positiveOrientations) ||
      !sameJson(axis.negativeOrientations, current.negativeOrientations)
    );
  });

  const liveQuestions = [...live.questions].sort(
    (first, second) => first.position - second.position,
  );

  if (bundle.survey.questions.length !== liveQuestions.length) {
    unsupported.push("the number of questions differs from the live survey");
  }

  bundle.survey.questions.forEach((question, index) => {
    const current = liveQuestions[index];
    const same =
      current &&
      question.id === current.id &&
      question.categoryId === current.categoryId &&
      question.text[language] === current.text &&
      (question.explanation?.[language] ?? null) === current.explanation &&
      question.answerType === current.answerType &&
      sameJson(
        question.possibleAnswers.map((answer) => [
          answer.text[language],
          answer.weight,
          answer.orientationIds,
        ]),
        current.possibleAnswers.map((answer) => [
          answer.text,
          answer.weight,
          answer.orientationIds,
        ]),
      );

    if (!same) unsupported.push(`question ${question.id} differs`);
  });

  if (
    !sameJson(
      bundle.survey.categories.map((c) => [c.id, c.name[language], c.weight]),
      live.categories.map((c) => [c.id, c.name, c.weight]),
    )
  ) {
    unsupported.push("the categories differ from the live survey");
  }

  const surveyImages =
    bundle.survey.logoUrl !== live.logoUrl ||
    bundle.survey.imageUrl !== live.imageUrl;

  return { orientations, axes, surveyImages, unsupported };
};

// The identifiers of a new version's draft by the identifiers of the version
// it copies: orientations by type and name, categories by name, axes by
// type and place, questions by place. Throws when a record cannot be matched
// to exactly one.
const matchDraft = (live, draft) => {
  const ids = new Map();
  const matchBy = (kind, sources, targets, keyOf) => {
    const byKey = new Map();

    for (const target of targets) {
      const key = keyOf(target);

      byKey.set(key, [...(byKey.get(key) ?? []), target]);
    }

    for (const source of sources) {
      const found = byKey.get(keyOf(source)) ?? [];

      if (found.length !== 1) {
        throw new Error(
          `${kind} ${source.id}: ${found.length} matches in the draft`,
        );
      }

      ids.set(source.id, found[0].id);
    }
  };
  const byPosition = (items) =>
    [...items].sort((first, second) => first.position - second.position);

  matchBy(
    "orientation",
    live.orientations,
    draft.orientations,
    (orientation) => `${orientation.type}:${orientation.generalName}`,
  );
  matchBy("category", live.categories, draft.categories, ({ name }) => name);
  matchBy(
    "axis",
    live.axis,
    draft.axis,
    (axis) => `${axis.type}:${axis.position}`,
  );

  const liveQuestions = byPosition(live.questions);
  const draftQuestions = byPosition(draft.questions);

  liveQuestions.forEach((question, index) => {
    if (!draftQuestions[index]) {
      throw new Error(`question ${question.id}: no match in the draft`);
    }

    ids.set(question.id, draftQuestions[index].id);
  });

  return ids;
};

const planApiQuiz = ({ slug, bundle, apiExport }, options) => {
  const language = apiExport.project.defaultLanguage;
  const live = apiExport.surveys[language];
  const changes = diffApiQuiz(bundle, apiExport);
  const remap = (context, id) => context.ids?.get(id) ?? `<draft id of ${id}>`;
  const steps = [
    step("PUT", "/api/v1/survey/{id}/owner", {
      path: () => `/api/v1/survey/${live.id}/owner`,
      body: () => ({
        accountId: options.ownerAccount ?? "<--owner-account>",
        reason: OWNER_REASON,
      }),
      note: "only the owner can start a new version",
    }),
    step("POST", "/api/v1/survey/{id}/edit", {
      path: () => `/api/v1/survey/${live.id}/edit`,
      capture: (reply, context) => {
        context.surveyId = reply.id;
        context.ids = matchDraft(live, reply);
      },
      note: "a draft copy of the live version, with new identifiers",
    }),
    ...changes.orientations.map((orientation) =>
      step("PUT", "/api/v1/survey/{surveyId}/orientations/{orientationId}", {
        path: (context) =>
          `/api/v1/survey/${context.surveyId}/orientations/${remap(context, orientation.id)}`,
        body: (context) => ({
          ...withoutId(orientation),
          linkedOrientations: orientation.linkedOrientations.map((id) =>
            remap(context, id),
          ),
        }),
        note: `orientation ${orientation.generalName[language].replace(/\s+/g, " ").slice(0, 60)}`,
      }),
    ),
    ...changes.axes.flatMap((axis) => {
      const position = bundle.axes.findIndex(({ id }) => id === axis.id);

      return [
        step("DELETE", "/api/v1/survey/{surveyId}/axis/{axisId}", {
          path: (context) =>
            `/api/v1/survey/${context.surveyId}/axis/${remap(context, axis.id)}`,
          note: `axis ${axis.name}: the API cannot rename an axis`,
        }),
        step("POST", "/api/v1/survey/{id}/axis", {
          path: (context) => `/api/v1/survey/${context.surveyId}/axis`,
          body: (context) => ({
            ...axis,
            id: remap(context, axis.id),
            position,
            positiveOrientations: axis.positiveOrientations.map((id) =>
              remap(context, id),
            ),
            negativeOrientations: axis.negativeOrientations.map((id) =>
              remap(context, id),
            ),
          }),
        }),
      ];
    }),
    ...(changes.surveyImages
      ? [
          step("PATCH", "/api/v1/survey/{id}", {
            path: (context) => `/api/v1/survey/${context.surveyId}`,
            body: () => ({
              logoUrl: bundle.survey.logoUrl,
              imageUrl: bundle.survey.imageUrl,
            }),
          }),
        ]
      : []),
    ...bundle.resultSections.map((section) =>
      step("POST", "/api/v1/survey/{surveyId}/result-sections", {
        path: (context) => `/api/v1/survey/${context.surveyId}/result-sections`,
        body: (context) => ({
          ...section,
          ...(section.orientationIds
            ? {
                orientationIds: section.orientationIds.map((id) =>
                  remap(context, id),
                ),
              }
            : {}),
          ...(section.axisIds
            ? { axisIds: section.axisIds.map((id) => remap(context, id)) }
            : {}),
        }),
      }),
    ),
    ...publishSteps(slug),
  ];

  return {
    kind: "new-version",
    steps,
    context: { projectId: apiExport.project.id, surveyId: "<new version>" },
    changes,
  };
};

// --- Checks of the API's current state (GET only) ---------------------------

const checkState = async (client, quiz, plan, projects, options) => {
  const problems = [];

  if (plan.kind === "new") {
    const reused = options.reuseProjects[quiz.slug];

    if (reused) {
      await client.get(`/api/v1/project/${reused}`).catch((error) => {
        problems.push(`--reuse-project: ${error.message}`);
      });
    } else {
      const names = Object.values(quiz.bundle.project.name);
      const clash = projects.find((project) => names.includes(project.name));

      if (clash && quiz.bundle.survey.type === "OFFICIAL") {
        problems.push(
          `an official project named "${clash.name}" exists (${clash.id}): the API refuses a second one; reuse it with --reuse-project`,
        );
      }
    }

    if (QUIZ_PROJECT_IDS[quiz.slug]) {
      problems.push(
        "the app reads this quiz from the API but its export api-<slug>.json is missing",
      );
    }

    return problems;
  }

  const { project, surveys } = quiz.apiExport;
  const liveProject = await client.get(`/api/v1/project/${project.id}`);

  if (liveProject.latestSurveyId !== project.latestSurveyId) {
    problems.push(
      `the project's latest survey is ${liveProject.latestSurveyId}, the export has ${project.latestSurveyId}: export again`,
    );
  }

  const live = await client.get(
    `/api/v1/survey/${project.latestSurveyId}?all=true&lang=${project.defaultLanguage}`,
  );

  if (live.status !== "PUBLISHED") {
    problems.push(`the live survey is ${live.status}, not PUBLISHED`);
  }

  if (!sameJson(live, surveys[project.defaultLanguage])) {
    problems.push("the live survey differs from the export: export again");
  }

  if (!options.ownerAccount) {
    problems.push("--owner-account is needed to start a new version");
  }

  problems.push(...plan.changes.unsupported);

  return problems;
};

// --- Run -------------------------------------------------------------------

const describeStep = (planned, context) => {
  const body =
    planned.makeBody === undefined ? undefined : planned.makeBody(context);

  return { path: planned.path(context), body };
};

const main = async () => {
  const options = readArguments(process.argv.slice(2));
  const token = process.env.MYPOLITICS_API_TOKEN;

  // A failed run cannot be resumed yet and the planning logic has no tests,
  // so nothing is written until gi-org-pl/mypolitics-app#895 is done; that
  // issue removes this guard.
  if (options.apply) {
    throw new Error(
      "--apply is disabled until https://github.com/gi-org-pl/mypolitics-app/issues/895 (resume after a failed run, unit tests) is done; the dry run works without it",
    );
  }

  if (options.apply && (options.slugs.length === 0 || !token)) {
    throw new Error("--apply needs explicit slugs and MYPOLITICS_API_TOKEN");
  }

  const client = createClient({
    api: options.api,
    apply: options.apply,
    token,
  });
  const all = readQuizzes();
  const unknown = options.slugs.filter(
    (slug) => !all.some((quiz) => quiz.slug === slug),
  );

  if (unknown.length > 0) {
    throw new Error(`No bundle for ${unknown.join(", ")}`);
  }

  const quizzes =
    options.slugs.length > 0
      ? all.filter(({ slug }) => options.slugs.includes(slug))
      : all;
  const spec = await client.get("/api-json");
  const projects = await client.get("/api/v1/project");
  let errorCount = 0;
  const results = [];

  for (const quiz of quizzes) {
    const plan = quiz.apiExport
      ? planApiQuiz(quiz, options)
      : planNewQuiz(quiz, options);
    const problems = await checkState(client, quiz, plan, projects, options);
    const warnings = new Map();
    const errors = [...problems];

    console.log(`\n## ${quiz.slug} (${plan.kind}, ${plan.steps.length} calls)`);

    for (const planned of plan.steps) {
      const { path, body } = describeStep(planned, plan.context);

      for (const issue of checkStep(spec, { ...planned, body })) {
        if (issue.level === "error") {
          errors.push(
            `${planned.method} ${path} ${issue.path}: ${issue.message}`,
          );
        } else {
          const key = `${planned.template} ${issue.path}: ${issue.message}`;

          warnings.set(key, (warnings.get(key) ?? 0) + 1);
        }
      }

      if (options.verbose || !options.apply) {
        const size =
          body === undefined ? "" : ` (${JSON.stringify(body).length} B)`;

        console.log(
          `- ${planned.method} ${path}${size}${planned.note ? ` - ${planned.note}` : ""}`,
        );
      }
    }

    if (options.verbose) {
      for (const [key, count] of warnings) {
        console.log(`  warning x${count}: ${key}`);
      }
    } else if (warnings.size > 0) {
      const total = [...warnings.values()].reduce(
        (sum, count) => sum + count,
        0,
      );

      console.log(
        `  ${total} type warnings where the description says object or an array of arrays for texts and lists of texts (--verbose lists them)`,
      );
    }

    for (const error of errors) console.log(`  ERROR: ${error}`);

    errorCount += errors.length;

    if (options.apply) {
      if (errors.length > 0) {
        throw new Error(`${quiz.slug}: not applied, ${errors.length} errors`);
      }

      for (const planned of plan.steps) {
        const { path, body } = describeStep(planned, plan.context);
        const reply = await client.send(planned.method, path, body);

        planned.capture?.(reply, plan.context);
        console.log(`  done: ${planned.method} ${path}`);

        if (options.log) {
          writeFileSync(
            options.log,
            JSON.stringify(
              [
                ...results,
                {
                  slug: quiz.slug,
                  ...plan.context,
                  ids: Object.fromEntries(plan.context.ids ?? []),
                },
              ],
              null,
              2,
            ),
          );
        }
      }

      results.push({
        slug: quiz.slug,
        projectId: plan.context.projectId,
        surveyId: plan.context.surveyId,
        ids: Object.fromEntries(plan.context.ids ?? []),
      });
    }
  }

  console.log(
    `\n${quizzes.length} bundles, ${errorCount} errors${options.apply ? "" : " (dry run: nothing was written)"}`,
  );

  if (options.apply) console.log(JSON.stringify(results, null, 2));

  process.exitCode = errorCount > 0 ? 1 : 0;
};

await main();
