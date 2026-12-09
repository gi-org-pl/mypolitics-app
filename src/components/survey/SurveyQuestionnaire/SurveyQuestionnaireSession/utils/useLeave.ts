import { use, useCallback, useEffect, useRef } from "react";

import type { SurveySessionApi } from "@/types/survey";
import { rememberOwnResult } from "@/utils/comparison/own-results/rememberOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

// `onLeave` of the screen: the stored session is removed, the result of that
// session is remembered as handed in from this browser - a comparison opened
// from a link offers to join with it - and then it is opened: its identifier
// is the identifier of the session.
// Called again, it does nothing: the result is opened once. The session in
// memory is not touched, so the screen keeps showing what it showed for as
// long as it is there.
//
// The session that was handed in is over once the screen is gone: a taker who
// comes back to the quiz finds a new one, and nothing of it is stored until
// they do something.
//
// A local run (`LocalSessionContext`) remembers nothing: its result exists
// only on the screen that shows it.
export const useLeave = (
  { session, leave, startOver }: SurveySessionApi,
  onResultOpen: (resultId: string) => void,
): (() => void) => {
  const isLocal = use(LocalSessionContext) !== undefined;
  const hasLeft = useRef(false);
  const sessionId = session.id;
  const { surveyId } = session;

  useEffect(
    () => () => {
      if (!hasLeft.current) return;

      hasLeft.current = false;
      startOver();
      leave();
    },
    [leave, startOver],
  );

  return useCallback(() => {
    if (hasLeft.current) return;

    hasLeft.current = true;
    leave();

    if (!isLocal) {
      rememberOwnResult(getComparisonStorage(), {
        surveyId,
        resultId: sessionId,
      });
    }

    onResultOpen(sessionId);
  }, [isLocal, leave, onResultOpen, sessionId, surveyId]);
};
