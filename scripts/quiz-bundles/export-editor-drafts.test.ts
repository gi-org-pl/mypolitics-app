import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import type { AxiosAdapter } from "axios";
import { describe, expect, it } from "vitest";
import { QUIZ_IMAGE_URL_MIME } from "@/components/editor/EditorBasicsTab/BasicsImages/BasicsImages.constants";
import { apiClient } from "@/services/api/client/apiClient";
import { getSurvey } from "@/services/api/client/getSurvey";
import { createMockAdapter } from "@/services/api/utils/mock/createMockAdapter";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { importDraftFile } from "@/services/draft-store/utils/importDraftFile";
import type { QuizDraft } from "@/types/quiz-draft";
import type { MockedQuizSource } from "@/types/quiz-mock";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

// Writes every quiz bundle of the temporary quiz data as a draft file the
// editor's "Importuj z pliku" accepts: the bundle is served by the app's own
// mock of whole quizzes, read back the way the editor imports a quiz from the
// API (`readSurveyFromApi`), and checked with the editor's own file import.
// It runs only with EXPORT_EDITOR_DRAFTS_DIR set, and writes <slug>.json and
// <slug>.issues.json (what "Do uzupełnienia" would list) there:
//   EXPORT_EDITOR_DRAFTS_DIR=out yarn vitest run scripts/quiz-bundles/export-editor-drafts.test.ts
const outDir = process.env.EXPORT_EDITOR_DRAFTS_DIR;
const DATA = "src/services/api/temporary-quiz-data";
const slugs = readdirSync(resolve(DATA))
  .flatMap((name) => name.match(/^quiz-bundle-(.+)\.json$/)?.[1] ?? [])
  .sort();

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

// What the API import leaves out of a survey and the draft can hold: its
// description (a copy of the quiz) and its logo and banner (images at an
// address, as the editor stores one typed in). Tags have no place in a draft.
const withSurveyFields = (
  draft: QuizDraft,
  survey: {
    description: Record<string, string>;
    logoUrl: string | null;
    imageUrl: string | null;
  },
  surveyId: string,
): QuizDraft => {
  let result: QuizDraft = {
    ...draft,
    copies: [
      ...draft.copies,
      ...Object.entries(survey.description).map(([lang, value]) => ({
        key: "description",
        lang,
        value,
      })),
    ],
  };
  const images: [string, string | null, number][] = [
    ["image.logo", survey.logoUrl, 0x2_00],
    ["image.banner", survey.imageUrl, 0x2_01],
  ];

  for (const [key, uri, suffix] of images) {
    if (uri) {
      result = setQuizImage(result, key, {
        id: toMockId(surveyId, suffix),
        uri,
        mime: QUIZ_IMAGE_URL_MIME,
        width: 1,
        height: 1,
      });
    }
  }

  return result;
};

const unreachable: AxiosAdapter = async () => {
  throw new Error("The mock must answer every request");
};

describe.skipIf(!outDir)("editor draft files of the quiz bundles", () => {
  apiClient.defaults.adapter = createMockAdapter(unreachable, sources);

  it("has the 14 bundles", () => {
    expect(slugs).toHaveLength(14);
  });

  it.each(slugs)("%s", async (slug) => {
    const surveyId = toMockId(sources[slug].legacySurveyId);
    const read = await readSurveyFromApi(
      surveyId,
      getSurvey,
      () => new Date("2026-12-13T00:00:00.000Z"),
    );

    expect(read.ok).toBe(true);
    if (!read.ok) return;

    const bundle = (
      await import(
        `../../src/services/api/temporary-quiz-data/quiz-bundle-${slug}.json`
      )
    ).default;
    const draft = withSurveyFields(read.draft, bundle.survey, surveyId);
    let text = JSON.stringify(draft, null, 2);

    for (const [served, own] of ownQuestionIds.get(slug) ?? []) {
      text = text.replaceAll(`"${served}"`, `"${own}"`);
    }

    const parsed = migrateQuizDraft(JSON.parse(text));

    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.notices).toEqual([]);

    const imported = await importDraftFile(text, {
      create: async () => ({ ok: true as const, revision: 0 }),
      save: async () => ({ ok: false as const, error: "storage" as const }),
      load: async () => ({ ok: false as const, error: "storage" as const }),
      putAsset: async () => ({ id: "x", uri: "x" }),
    } as never);

    expect(imported.ok).toBe(true);

    mkdirSync(resolve(outDir as string), { recursive: true });
    writeFileSync(resolve(outDir as string, `${slug}.json`), text);
    writeFileSync(
      resolve(outDir as string, `${slug}.issues.json`),
      JSON.stringify(validateQuizDraft(parsed.draft), null, 2),
    );
  });
});
