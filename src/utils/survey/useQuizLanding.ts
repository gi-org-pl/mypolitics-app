import { useLingui } from "@lingui/react";

import type { QuizStart } from "@/types/quiz-landing";
import { type SurveyLoadState, SurveyLoadStatus } from "@/types/survey";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";

import { getLegacyStart } from "./getLegacyStart";
import { getProjectId } from "./getProjectId";
import { isQuizMigrated } from "./isQuizMigrated";
import { toHomeQuizSurvey } from "./toHomeQuizSurvey";
import { useSurvey } from "./useSurvey";
import { useTemporarySurvey } from "./useTemporarySurvey";

// What the landing page of a slug shows, and where its start leads (the
// owner's decision of 2026-12-05, #538: every quiz of the home page has a
// landing page; whether it is migrated decides only where it is taken):
//
// - a quiz the app knows the project of: read from the API (or from the
//   mock, where the mocks are on); migrated, it starts in this app's
//   questionnaire, otherwise in the legacy app;
// - otherwise a quiz of the temporary quiz data: read from it, started in the
//   legacy app;
// - otherwise a quiz of the home page: its name alone, started in the legacy
//   app;
// - anything else is not found.
export const useQuizLanding = (
  slug: string,
): { load: SurveyLoadState; retry: () => void; start?: QuizStart } => {
  const { i18n } = useLingui();
  const projectId = getProjectId(slug);
  const api = useSurvey(projectId);
  const temporary = useTemporarySurvey(
    projectId === undefined ? slug : undefined,
  );
  const homeQuiz = findHomeQuiz(slug);
  const legacyStart = getLegacyStart(slug);

  if (projectId !== undefined) {
    return {
      ...api,
      start:
        isQuizMigrated(api.load) === true
          ? { type: "survey", slug }
          : legacyStart,
    };
  }

  if (temporary.load.status !== SurveyLoadStatus.NotFound) {
    return { ...temporary, start: legacyStart };
  }

  if (homeQuiz !== undefined) {
    return {
      load: {
        status: SurveyLoadStatus.Ready,
        survey: toHomeQuizSurvey(homeQuiz, i18n),
      },
      retry: temporary.retry,
      start: legacyStart,
    };
  }

  return temporary;
};
