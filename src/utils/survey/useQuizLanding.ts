import { useLingui } from "@lingui/react";

import { getSurvey } from "@/services/api/client/getSurvey";
import type { QuizStart } from "@/types/quiz-landing";
import { type SurveyLoadState, SurveyLoadStatus } from "@/types/survey";
import { findHomeQuiz } from "@/utils/home/findHomeQuiz";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";

import { getLegacyStart } from "./getLegacyStart";
import { getProjectId } from "./getProjectId";
import { isQuizMigrated } from "./isQuizMigrated";
import { toHomeQuizSurvey } from "./toHomeQuizSurvey";
import { toPublishedQuizLoad } from "./toPublishedQuizLoad";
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
// - otherwise a quiz of the community, read from the API by the slug or the
//   identifier in the address (#837), if the address can name a quiz at
//   all (`isQuizAddress`; anything else is not asked for): its address is
//   its main slug, or its identifier while it has none, and it starts in
//   this app's questionnaire at that address when it is migrated; it has no
//   start otherwise; a quiz that is not published is not found
//   (`toPublishedQuizLoad`);
// - anything else is not found.
export const useQuizLanding = (
  slug: string,
): {
  load: SurveyLoadState;
  retry: () => void;
  start?: QuizStart;
  address?: string; // of a quiz of the community, once it is read
} => {
  const { i18n } = useLingui();
  const projectId = getProjectId(slug);
  const api = useSurvey(projectId);
  const temporary = useTemporarySurvey(
    projectId === undefined ? slug : undefined,
  );
  const homeQuiz = findHomeQuiz(slug);
  const legacyStart = getLegacyStart(slug);
  const isCommunity =
    projectId === undefined &&
    temporary.load.status === SurveyLoadStatus.NotFound &&
    homeQuiz === undefined &&
    isQuizAddress(slug);
  const community = useSurvey(isCommunity ? slug : undefined, getSurvey);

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

  const load = toPublishedQuizLoad(community.load);
  const survey =
    load.status === SurveyLoadStatus.Ready ? load.survey : undefined;
  const address = survey && getQuizAddress(survey);

  return {
    load,
    retry: community.retry,
    address,
    start:
      address !== undefined && isQuizMigrated(load) === true
        ? { type: "survey", slug: address, projectId: survey?.projectId }
        : undefined,
  };
};
