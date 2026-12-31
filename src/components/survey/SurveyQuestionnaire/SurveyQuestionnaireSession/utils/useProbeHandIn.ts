import { useEffect, useRef } from "react";

import {
  type Survey,
  SurveyResultState,
  type SurveySession,
} from "@/types/survey";
import { canHandInProbe } from "@/utils/survey/probe-hand-in/canHandInProbe";
import { forgetProbeAnswers } from "@/utils/survey/probe-hand-in/forgetProbeAnswers";
import { handInProbe } from "@/utils/survey/probe-hand-in/handInProbe";
import { removeStoredSession } from "@/utils/survey/session/removeStoredSession";

// The answers to the survey of a study, once the quiz is being handed in. They
// are sent when the result of the quiz is stored, so that the survey never
// comes in its way, or they are deleted when they may not be sent. One of the
// two happens, once a session; the sending goes on when the screen is left.
//
// Deleting does not wait for the survey to be read again after a reload: the
// session knows where its record is kept.
export const useProbeHandIn = (
  probe: Survey | undefined,
  session: SurveySession,
): void => {
  const settledId = useRef<string | undefined>(undefined);
  const { id, phase, resultState, demographics, areDemographicsGiven } =
    session;
  const taken = session.probe?.isAccepted ? session.probe : undefined;
  const isHandingIn =
    phase === "results-calculation" || phase === "short-results";
  const isStored =
    resultState === SurveyResultState.Created ||
    resultState === SurveyResultState.Calculated;

  useEffect(() => {
    if (!taken || !isHandingIn || settledId.current === id) return;

    const answers = { demographics, areDemographicsGiven };

    if (!canHandInProbe(answers)) {
      removeStoredSession({ id: taken.surveyId, projectId: taken.projectId });

      if (probe) {
        settledId.current = id;
        forgetProbeAnswers(probe);
      }
    } else if (probe && isStored) {
      settledId.current = id;
      void handInProbe(probe, answers);
    }
  }, [
    probe,
    id,
    taken,
    isHandingIn,
    isStored,
    demographics,
    areDemographicsGiven,
  ]);
};
