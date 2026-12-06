import { DEFAULT_LANGUAGE } from "@/constants/common";
import { getSurvey } from "@/services/api/client/getSurvey";
import type { QuizDraft } from "@/types/quiz-draft";
import { type Survey, SurveyLoadStatus } from "@/types/survey";

import { surveyToQuizDraft } from "./surveyToQuizDraft";

export type ApiReadResult =
  | { ok: true; draft: QuizDraft }
  | { ok: false; error: "not-found" | "failed" };

// A public quiz as a quiz draft, without storing it: read once per language
// it is written in, merged into one draft that keeps the API's ids. Nothing
// is written to the API.
export const readSurveyFromApi = async (
  surveyId: string,
  read: typeof getSurvey = getSurvey,
  now: () => Date = () => new Date(),
): Promise<ApiReadResult> => {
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

  return { ok: true, draft: surveyToQuizDraft(byLanguage, defaultLang, now()) };
};
