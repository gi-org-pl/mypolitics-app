import { useLingui } from "@lingui/react";

import { getQuizWithSolves } from "@/services/api/client/getQuizWithSolves";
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
// - a quiz of the API, read by the slug or the identifier in the address
//   (`getQuiz`), or from the mock, where the mocks are on: its address is its
//   main slug, or its identifier while it has none; migrated, it starts in
//   this app's questionnaire at that address, otherwise in the legacy app,
//   when that has it. An address that can name no quiz (`isQuizAddress`) is
//   not asked for, and a quiz that is not published is not found
//   (`toPublishedQuizLoad`);
// - otherwise, once the API says it has no such quiz, a quiz of the temporary
//   quiz data (read at the same time, so it is there by then), started in the
//   legacy app;
// - otherwise a quiz of the home page: its name alone, started in the legacy
//   app;
// - anything else is not found.
export const useQuizLanding = (
  slug: string,
): {
  load: SurveyLoadState;
  retry: () => void;
  start?: QuizStart;
  address?: string; // of a quiz of the API, once it is read
} => {
  const { i18n } = useLingui();
  const api = useSurvey(
    isQuizAddress(slug) ? slug : undefined,
    getQuizWithSolves,
  );
  const temporary = useTemporarySurvey(
    getProjectId(slug) === undefined ? slug : undefined,
  );
  const homeQuiz = findHomeQuiz(slug);
  const legacyStart = getLegacyStart(slug);
  const load = toPublishedQuizLoad(api.load);

  if (load.status === SurveyLoadStatus.Ready) {
    const address = getQuizAddress(load.survey);

    return {
      load,
      retry: api.retry,
      address,
      start:
        isQuizMigrated(load) === true
          ? { type: "survey", slug: address ?? slug }
          : legacyStart,
    };
  }

  if (
    load.status !== SurveyLoadStatus.NotFound ||
    getProjectId(slug) !== undefined
  ) {
    return { load, retry: api.retry };
  }

  if (temporary.load.status !== SurveyLoadStatus.NotFound) {
    return { ...temporary, start: legacyStart };
  }

  return homeQuiz === undefined
    ? { load, retry: api.retry }
    : {
        load: {
          status: SurveyLoadStatus.Ready,
          survey: toHomeQuizSurvey(homeQuiz, i18n),
        },
        retry: temporary.retry,
        start: legacyStart,
      };
};
