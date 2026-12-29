import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import type { AxiosAdapter } from "axios";
import { describe, expect, it } from "vitest";
import { apiClient } from "@/services/api/client/apiClient";
import { getSurvey } from "@/services/api/client/getSurvey";
import { createMockAdapter } from "@/services/api/utils/mock/createMockAdapter";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { toDraftQuizBundle } from "@/services/api/utils/quiz-bundle/toDraftQuizBundle";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { importDraftFile } from "@/services/draft-store/utils/importDraftFile";
import type { QuizDraft } from "@/types/quiz-draft";
import type { MockedQuizSource } from "@/types/quiz-mock";
import { type Survey, SurveyLoadStatus } from "@/types/survey";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

// Writes every quiz of the temporary quiz data as a draft file the editor's
// import from a file accepts. A quiz made in the editor (`draft-<slug>.json`)
// is its own draft; any other is its bundle, served by the app's own mock of
// whole quizzes and read back the way the editor imports a quiz from the API
// (`readSurveyFromApi`). Each file goes through the editor's own import, and
// what the editor would then send has to read as the same quiz the bundle
// does.
// It runs only with EXPORT_EDITOR_DRAFTS_DIR set, and writes <slug>.json and
// <slug>.issues.json (what the editor would ask to complete) there:
//   EXPORT_EDITOR_DRAFTS_DIR=out yarn vitest run scripts/quiz-bundles/export-editor-drafts.test.ts
const outDir = process.env.EXPORT_EDITOR_DRAFTS_DIR;
const DATA = "src/services/api/temporary-quiz-data";
const NOW = () => new Date("2026-12-22T00:00:00.000Z");
const slugs = readdirSync(resolve(DATA))
  .flatMap((name) => name.match(/^quiz-bundle-(.+)\.json$/)?.[1] ?? [])
  .sort();

// The published quizzes two of the files are new versions of. A draft that
// names its quiz as its source can be published as the quiz's new version;
// one that names none can only be a new quiz.
const PUBLISHED_SURVEYS: Record<string, string> = {
  mypolitics: "60beb898-a4e4-4160-88c4-07a9931ab499",
  prezydencki2025: "270f6c12-6551-4661-bfcf-52635a703928",
};

const toLegacyId = (index: number) => index.toString(16).padStart(24, "0");

// The two quizzes of the API keep the API's own question ids, which the mock
// cannot derive answer ids from. They are served under ids the mock can, and
// given back their own in the draft.
const MOCK_SHAPED =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-8[\da-f]{3}-[\da-f]{6}0{6}$/;
const toServedId = (index: number) =>
  `${index.toString(16).padStart(8, "0")}-0000-4000-8000-000000000000`;
const ownQuestionIds = new Map<string, Map<string, string>>();

const loadBundle = async (slug: string) => {
  const bundle = structuredClone(
    (
      await import(
        `../../src/services/api/temporary-quiz-data/quiz-bundle-${slug}.json`
      )
    ).default,
  );
  const served = new Map<string, string>();

  for (const [index, question] of bundle.survey.questions.entries()) {
    if (!MOCK_SHAPED.test(question.id)) {
      served.set(toServedId(index + 1), question.id);
      question.id = toServedId(index + 1);
    }
  }

  ownQuestionIds.set(slug, served);

  return bundle;
};

const sources: Record<string, MockedQuizSource> = Object.fromEntries(
  slugs.map((slug, index) => [
    slug,
    { legacySurveyId: toLegacyId(index + 1), load: () => loadBundle(slug) },
  ]),
);

const unreachable: AxiosAdapter = async () => {
  throw new Error("The mock must answer every request");
};

const isEditorQuiz = (slug: string) =>
  existsSync(resolve(DATA, `draft-${slug}.json`));

const readOwnDraft = async (slug: string): Promise<unknown> =>
  (
    await import(
      `../../src/services/api/temporary-quiz-data/draft-${slug}.json`
    )
  ).default;

const readBundleDraft = async (slug: string): Promise<unknown> => {
  apiClient.defaults.adapter = createMockAdapter(unreachable, sources);

  const read = await readSurveyFromApi(
    toMockId(sources[slug].legacySurveyId),
    getSurvey,
    NOW,
  );

  if (!read.ok) throw new Error(`${slug} does not read as a draft`);

  let text = JSON.stringify(read.draft);

  for (const [served, own] of ownQuestionIds.get(slug) ?? []) {
    text = text.replaceAll(`"${served}"`, `"${own}"`);
  }

  return JSON.parse(text);
};

const toSource = (slug: string): QuizDraft["source"] =>
  Object.hasOwn(PUBLISHED_SURVEYS, slug)
    ? {
        kind: "api",
        ref: PUBLISHED_SURVEYS[slug],
        importedAt: NOW().toISOString(),
      }
    : undefined;

// A quiz without what an old bundle writes in another way: the case of a
// colour, the step of an answer it leaves to the order of the answers, an
// image under an avatar, which is drawn instead of it, and the category of an
// axis given by its name.
const toComparable = ({
  questions,
  orientations,
  axes,
  ...survey
}: Survey): object => ({
  ...survey,
  questions: questions.map(({ possibleAnswers, ...question }) => ({
    ...question,
    possibleAnswers: possibleAnswers.map(({ step, ...answer }) => answer),
  })),
  orientations: orientations.map(({ color, icon, imageUrl, ...each }) => ({
    ...each,
    color: color?.toUpperCase(),
    image: each.avatar ? undefined : { icon, imageUrl: imageUrl?.length },
  })),
  axes: axes.map(({ categoryId, categoryName, ...axis }) => ({
    ...axis,
    category:
      categoryName ??
      survey.categories.find(({ id }) => id === categoryId)?.name,
  })),
});

// The quiz a taker would get from a registry of bundles.
const readServed = async (
  slug: string,
  quizzes: Record<string, MockedQuizSource>,
): Promise<object> => {
  apiClient.defaults.adapter = createMockAdapter(unreachable, quizzes);

  const result = await getSurvey(toMockId(sources[slug].legacySurveyId), "pl");

  if (result.status !== SurveyLoadStatus.Ready)
    throw new Error(`${slug} does not read as a quiz`);

  return toComparable(result.survey);
};

// What the editor would send for the draft, as a bundle under the ids the
// quiz's own bundle is served by.
const toSentSource = (slug: string, draft: QuizDraft): MockedQuizSource => ({
  legacySurveyId: sources[slug].legacySurveyId,
  load: async () => {
    const { survey, tags } = await loadBundle(slug);
    const sent = toDraftQuizBundle(draft, tags);

    // A quiz sent from the editor is a community one until a moderator says
    // otherwise.
    sent.survey.type = survey.type;

    for (const [index, question] of sent.survey.questions.entries()) {
      question.id = survey.questions[index].id;
    }

    return sent;
  },
});

describe.skipIf(!outDir)("editor draft files of the quiz bundles", () => {
  it("has the 24 bundles", () => {
    expect(slugs).toHaveLength(24);
  });

  it.each(slugs)("%s", async (slug) => {
    const document = isEditorQuiz(slug)
      ? await readOwnDraft(slug)
      : await readBundleDraft(slug);
    const read = migrateQuizDraft(document);

    if (!read.ok) throw new Error(`${slug} is not a draft: ${read.error}`);

    expect(read.notices).toEqual([]);

    const text = JSON.stringify(
      { ...read.draft, status: "draft", source: toSource(slug) },
      null,
      2,
    );
    const imported = await importDraftFile(text, createMemoryDraftStore(), {
      fileName: `${slug}.json`,
    });

    if (!imported.ok) throw new Error(`${slug}: ${imported.error}`);

    expect(imported.draft.source?.kind).toBe(
      Object.hasOwn(PUBLISHED_SURVEYS, slug) ? "api" : "file",
    );
    expect(
      await readServed(slug, { [slug]: toSentSource(slug, imported.draft) }),
    ).toEqual(await readServed(slug, sources));

    mkdirSync(resolve(outDir as string), { recursive: true });
    writeFileSync(resolve(outDir as string, `${slug}.json`), text);
    writeFileSync(
      resolve(outDir as string, `${slug}.issues.json`),
      JSON.stringify(validateQuizDraft(imported.draft), null, 2),
    );
  });
});
