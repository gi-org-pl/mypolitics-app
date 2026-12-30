import { readFile } from "node:fs/promises";

// Compares the quizzes of the API with the table of what each has to be
// (quizzes-in-api.json beside this file). It only reads public addresses, a
// few at a time, and needs nothing but Node and the two files:
//
//   node scripts/check-quizzes-in-api.mjs             every quiz
//   node scripts/check-quizzes-in-api.mjs europe      only the ones named
//
// Each quiz is READY, WRONG - it is in the API and something has to be put
// right - or NOT IN THE API. It ends with 1 while one of them is not ready,
// and with 2 when the API could not be read. VITE_API_URL names another API.
const API_URL = process.env.VITE_API_URL || "https://api.mypolitics.pl/api";
const LANGUAGE = "pl";
const ATTEMPTS = 3;
const RETRY_DELAY_MS = 1000;
const TIMEOUT_MS = 30_000;
const PARALLEL = 3;

const PANEL = "/admin/quizzes/";
const IMAGE_NAMES = { logoUrl: "logo", imageUrl: "picture" };
const COUNT_NAMES = {
  questions: "questions",
  orientations: "orientations",
  categories: "categories",
  axis: "axes",
};

const { specialTags, fundingTags, fundingBySpecialTag, topics, quizzes } =
  JSON.parse(
    await readFile(new URL("quizzes-in-api.json", import.meta.url), "utf8"),
  );

/** The body of a reply, or `undefined` when the API has nothing there. */
const read = async (path, params = {}, attempt = 1) => {
  const query = new URLSearchParams({ ...params, lang: LANGUAGE });

  try {
    const response = await fetch(`${API_URL}${path}?${query}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error(`answered ${response.status}`);

    return await response.json();
  } catch (error) {
    if (attempt === ATTEMPTS) {
      throw new Error(`${API_URL}${path}: ${error.message}`);
    }

    await new Promise((resolve) =>
      setTimeout(resolve, attempt * RETRY_DELAY_MS),
    );

    return read(path, params, attempt + 1);
  }
};

const readList = async (params) => {
  const list = await read("/v1/survey", params);

  if (!Array.isArray(list)) throw new Error("The list of quizzes is no list");

  return list;
};

const readSurvey = (idOrSlug) =>
  read(`/v1/survey/${encodeURIComponent(idOrSlug)}`);

const count = (value) => (Array.isArray(value) ? value.length : 0);

const isSameQuiz = ({ projectId, counts }, survey) =>
  projectId
    ? survey.projectId === projectId
    : Object.keys(COUNT_NAMES).every(
        (key) => count(survey[key]) === counts[key],
      );

const quote = (names) => names.map((name) => `"${name}"`).join(", ");

const nameOf = (tag) => specialTags[tag] ?? topics[tag];

// The page of a quiz shows the marking of the grant only with its tag, which
// no file of a quiz carries. The special tags in the table tell the grant.
const getFundingProblems = (quiz, tags) => {
  const expected = quiz.specialTags.map((tag) => fundingBySpecialTag[tag]);
  const missing = Object.keys(fundingTags).filter(
    (tag) => expected.includes(tag) && !tags.includes(tag),
  );
  const extra = Object.keys(fundingTags).filter(
    (tag) => tags.includes(tag) && !expected.includes(tag),
  );
  const problems = [];

  if (missing.length > 0) {
    problems.push(
      `its page lacks the marking of the grant that paid for it: switch on ${quote(missing.map((tag) => fundingTags[tag]))} under "Finansowanie"`,
    );
  }

  if (extra.length > 0) {
    problems.push(
      `its page shows the marking of a grant that did not pay for it: switch off ${quote(extra.map((tag) => fundingTags[tag]))} under "Finansowanie"`,
    );
  }

  return problems;
};

const getTagProblems = (quiz, survey) => {
  const tags = survey.tags ?? [];
  const missing = (expected) => expected.filter((tag) => !tags.includes(tag));
  const extra = Object.keys(specialTags).filter(
    (tag) => tags.includes(tag) && !quiz.specialTags.includes(tag),
  );
  const problems = [];

  if (missing(quiz.specialTags).length > 0) {
    problems.push(
      `a special tag is missing: switch on ${quote(missing(quiz.specialTags).map(nameOf))} under "Tagi specjalne"`,
    );
  }

  if (extra.length > 0) {
    problems.push(
      `a special tag it should not have: switch off ${quote(extra.map(nameOf))} under "Tagi specjalne"`,
    );
  }

  if (missing(quiz.topics).length > 0) {
    problems.push(
      `a topic is missing: switch on ${quote(missing(quiz.topics).map(nameOf))} under "Tematy"`,
    );
  }

  return [...problems, ...getFundingProblems(quiz, tags)];
};

const getContentProblems = (quiz, survey) => {
  const problems = [];
  const missingImages = quiz.images.filter((key) => !survey[key]);

  if (survey.type !== quiz.type) {
    problems.push(
      quiz.type === "OFFICIAL"
        ? 'it is not official: "Rodzaj quizu" is set before "Opublikuj" and stays, so import the file again, set "Oficjalny" and move the address and the tags to the new quiz'
        : 'it is official and should be a community quiz: "Rodzaj quizu" is set before "Opublikuj" and stays, so import the file again with "Społecznościowy" and move the address and the tags to the new quiz',
    );
  }

  if (!survey.description?.trim()) {
    problems.push(
      `it has no description: import ${quiz.file} again, or add it in the editor`,
    );
  }

  if (missingImages.length > 0) {
    problems.push(
      `it has no ${missingImages.map((key) => IMAGE_NAMES[key]).join(" and no ")}: import ${quiz.file} again, or add it in the editor`,
    );
  }

  return problems;
};

const getDifference = (quiz, survey) => {
  if (quiz.projectId) return "it belongs to another project, a test copy";

  return Object.entries(COUNT_NAMES)
    .filter(([key]) => count(survey[key]) !== quiz.counts[key])
    .map(
      ([key, name]) =>
        `${count(survey[key])} ${name} instead of ${quiz.counts[key]}`,
    )
    .join(", ");
};

/** What is wrong when the address opens something else than the quiz. */
const getOtherQuizProblem = (quiz, survey) => {
  const other = quizzes.find(
    (candidate) => candidate !== quiz && isSameQuiz(candidate, survey),
  );
  const difference = getDifference(quiz, survey);

  if (other) {
    return `the address opens another quiz, "${survey.title}": remove "${quiz.slug}" from its "Adresy" and give it "${other.slug}"`;
  }

  if (!quiz.projectId && survey.title === quiz.title) {
    return `the address opens a quiz with this title that is not the one of ${quiz.file} (${difference}): a test copy, or an import that stopped halfway. Move the address to the right quiz, or import the file again`;
  }

  return `the address opens the wrong quiz, "${survey.title}" (${difference}): remove "${quiz.slug}" from its "Adresy" and give it to the right quiz`;
};

// The version that takes answers. The project cannot tell it: the version it
// names as the latest does not change when a newer one is published.
const findPublishedVersion = async (projectId) => {
  const project = await read(`/v1/project/${projectId}`);
  const versions = [...(project?.surveys ?? [])].sort((one, other) =>
    other.createdAt.localeCompare(one.createdAt),
  );

  for (const { id } of versions) {
    const survey = await readSurvey(id);

    if (survey?.status === "PUBLISHED") return survey;
  }

  return undefined;
};

/** The quiz itself when it is public, but does not have its address. */
const findWithoutAddress = async (quiz, publicList) => {
  if (quiz.projectId) return findPublishedVersion(quiz.projectId);

  for (const { id, title } of publicList) {
    if (title !== quiz.title) continue;

    const survey = await readSurvey(id);

    if (survey && isSameQuiz(quiz, survey)) return survey;
  }

  return undefined;
};

// Without the setting the header shows "?" instead of a result of 25% or less.
const namesLowMatch = (sections) =>
  sections
    .filter(({ type }) => type === "header")
    .every(({ config }) =>
      config?.some(({ key, value }) => key === "lowMatch" && value === "named"),
    );

const checkQuiz = async (quiz, { publicList, taggedIds }) => {
  const atAddress = await readSurvey(quiz.slug);
  const isRightQuiz = atAddress !== undefined && isSameQuiz(quiz, atAddress);
  const survey = isRightQuiz
    ? atAddress
    : await findWithoutAddress(quiz, publicList);
  const problems = [];
  const notes = [];

  if (atAddress && !isRightQuiz) {
    problems.push(
      `${getOtherQuizProblem(quiz, atAddress)} (that quiz is at ${PANEL}${atAddress.id})`,
    );
  }

  if (!survey) {
    return { quiz, state: atAddress ? "WRONG" : "NOT IN THE API", problems };
  }

  const slugs = survey.slugs ?? [];

  if (!slugs.includes(quiz.slug)) {
    problems.push(
      slugs.length > 0
        ? `its address is ${quote(slugs)}: add "${quiz.slug}" under "Adresy" and make it the main one`
        : `it has no address: add "${quiz.slug}" under "Adresy"`,
    );
  } else if (slugs[0] !== quiz.slug) {
    problems.push(
      `its main address is "${slugs[0]}": press "Ustaw jako główny" at "${quiz.slug}" under "Adresy"`,
    );
  }

  problems.push(...getTagProblems(quiz, survey));
  problems.push(...getContentProblems(quiz, survey));

  if (survey.isPublic === false) {
    problems.push(
      "it is not public: switch its special tag off and on again, that makes it public",
    );
  } else if (
    problems.length === 0 &&
    !taggedIds.has(survey.id) &&
    survey.status === "PUBLISHED"
  ) {
    problems.push(
      "it is not in the lists yet: the API keeps a list for up to 5 minutes, so check again then",
    );
  }

  if (survey.status !== "PUBLISHED") {
    problems.push(
      `it is not published (${survey.status}): press "Opublikuj" in the panel`,
    );
  }

  // The app keeps the result modules of the quizzes it knows by project.
  if (quiz.counts) {
    const sections = await read(`/v1/survey/${survey.id}/result-sections`);

    if (count(sections) < quiz.counts.resultModules) {
      problems.push(
        `it has ${count(sections)} of ${quiz.counts.resultModules} result modules: the import stopped halfway, import ${quiz.file} again`,
      );
    }

    if (quiz.namesLowMatch && !namesLowMatch(sections ?? [])) {
      problems.push(
        `people at 25% or less see "?" instead of their result: import ${quiz.file} again, check that "Wyniki" > the header module > "Pokaż lidera" is "Zawsze", and press "Opublikuj nową wersję"`,
      );
    }

    if (survey.title !== quiz.title) {
      notes.push(`its title is "${survey.title}", not "${quiz.title}"`);
    }
  }

  if (survey.id === quiz.oldVersion) {
    notes.push(
      "still the old version, part 4 of the checklist is left. The new one is published on the day of the switch",
    );
  }

  return {
    quiz,
    id: survey.id,
    state: problems.length > 0 ? "WRONG" : "READY",
    problems,
    notes,
  };
};

/** The results of `check` on each item, in their order, `PARALLEL` at once. */
const checkAll = async (items, check) => {
  const results = [];
  let next = 0;

  const work = async () => {
    while (next < items.length) {
      const index = next++;

      results[index] = await check(items[index]);
    }
  };

  await Promise.all(Array.from({ length: PARALLEL }, work));

  return results;
};

const print = ({ quiz, id, state, problems, notes = [] }) => {
  console.log(`${state.padEnd(14)} ${quiz.slug} - ${quiz.title}`);

  if (state === "WRONG" && id) console.log(`    open ${PANEL}${id}`);
  for (const problem of problems) console.log(`    - ${problem}`);
  for (const note of notes) console.log(`    note: ${note}`);
};

const run = async () => {
  const named = process.argv.slice(2);
  const unknown = named.filter(
    (slug) => !quizzes.some((quiz) => quiz.slug === slug),
  );

  if (unknown.length > 0) {
    throw new Error(`Not in quizzes-in-api.json: ${unknown.join(", ")}`);
  }

  const chosen = quizzes.filter(
    ({ slug }) => named.length === 0 || named.includes(slug),
  );
  const publicList = await readList();
  const tagged = await readList({ tags: Object.keys(specialTags).join(",") });
  const taggedIds = new Set(tagged.map(({ id }) => id));
  const results = await checkAll(chosen, (quiz) =>
    checkQuiz(quiz, { publicList, taggedIds }),
  );

  for (const result of results) print(result);

  const known = new Set(results.map(({ id }) => id));
  const others = tagged.filter(({ id }) => !known.has(id));
  const countOf = (state) =>
    results.filter((result) => result.state === state).length;

  if (named.length === 0 && others.length > 0) {
    console.log("\nAlso in the lists, and not one of these quizzes:");

    for (const { id, title, tags } of others) {
      const names = tags.filter((tag) => tag in specialTags).map(nameOf);

      console.log(`    ${title} (${quote(names)}): ${PANEL}${id}`);
    }
  }

  if (countOf("NOT IN THE API") > 0) {
    console.log(
      '\nNOT IN THE API: not imported, not published yet, or published and still hidden. A published quiz becomes public with its first tag under "Tagi specjalne".',
    );
  }

  console.log(
    `\n${countOf("READY")} of ${results.length} ready, ${countOf("WRONG")} to put right, ${countOf("NOT IN THE API")} not in the API (${API_URL})`,
  );

  if (countOf("READY") < results.length) process.exitCode = 1;
};

try {
  await run();
} catch (error) {
  console.error(`The check could not be made. ${error.message}`);
  process.exitCode = 2;
}
