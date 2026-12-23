import { use, useCallback } from "react";

import type { SurveySessionApi } from "@/types/survey";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

// `onFinish` of the screen: the result of the session is calculated. It is
// remembered as handed in from this browser - a comparison opened from a link
// offers to join with it - whoever asked to know is told, and the session
// goes on to the short card of the result.
//
// A local run (`LocalSessionContext`) remembers nothing: its result exists
// only on the screen that shows it.
export const useFinish = (
  { session, showShortResults }: SurveySessionApi,
  onFinish?: () => void,
): (() => void) => {
  const isLocal = use(LocalSessionContext) !== undefined;
  const { id: resultId, surveyId } = session;

  return useCallback(() => {
    if (!isLocal) {
      rememberOwnResult(getComparisonStorage(), { surveyId, resultId });
    }

    onFinish?.();
    showShortResults();
  }, [isLocal, onFinish, resultId, showShortResults, surveyId]);
};
