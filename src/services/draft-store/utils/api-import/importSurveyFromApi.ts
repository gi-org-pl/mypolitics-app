import { DEFAULT_LANGUAGE } from "@/constants/common";
import { getSurvey } from "@/services/api/client/getSurvey";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { type Survey, SurveyLoadStatus } from "@/types/survey";

import { surveyToQuizDraft } from "./surveyToQuizDraft";

export type ApiImportResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: "not-found" | "failed" | "storage" | "conflict" };

// Pulls a public quiz into a local draft: read once per language it is
// written in, merged into one draft that keeps the API's ids, and stored.
// For development builds only; nothing is written to the API.
export const importSurveyFromApi = async (
  surveyId: string,
  store: Pick<QuizDraftStore, "create">,
  read: typeof getSurvey = getSurvey,
  now: () => Date = () => new Date(),
): Promise<ApiImportResult> => {
  const first = await read(surveyId, DEFAULT_LANGUAGE);

  if (first.status !== SurveyLoadStatus.Ready) {
    return {
      ok: false,
      error:
        first.status === SurveyLoadStatus.NotFound ? "not-found" : "failed",
    };
  }

  // The first reply says which languages the quiz has; each one is then read
  // by name, so no reply is filed under the wrong language.
  const defaultLang = first.survey.defaultLanguage ?? DEFAULT_LANGUAGE;
  const languages = [
    defaultLang,
    ...first.survey.supportedLanguages.filter((lang) => lang !== defaultLang),
  ];
  const byLanguage: Record<string, Survey> = {};

  for (const lang of languages) {
    const result = await read(surveyId, lang);

    if (result.status !== SurveyLoadStatus.Ready) {
      return { ok: false, error: "failed" };
    }

    byLanguage[lang] = result.survey;
  }

  const draft = surveyToQuizDraft(byLanguage, defaultLang, now());
  const created = await store.create(draft);

  return created.ok
    ? { ok: true, draft }
    : {
        ok: false,
        error: created.error === "conflict" ? "conflict" : "storage",
      };
};
