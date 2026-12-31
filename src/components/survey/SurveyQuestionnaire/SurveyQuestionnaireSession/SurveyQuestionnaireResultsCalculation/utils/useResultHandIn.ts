import { use, useEffect, useState } from "react";

import { CREATE_RESULT_TIMEOUT_MS } from "@/constants/survey";
import { findNewerSurveyId } from "@/services/api/client/findNewerSurveyId";
import {
  CreateResultOutcome,
  type SurveyPhaseContentProps,
} from "@/types/survey";
import { buildResultInput } from "@/utils/survey/result/buildResultInput";
import { isResultCalculated } from "@/utils/survey/result/isResultCalculated";
import { loadResult } from "@/utils/survey/result/loadResult";
import { sendHandIn } from "@/utils/survey/result/sendHandIn";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { RESULT_STATES } from "../SurveyQuestionnaireResultsCalculation.constants";
import {
  HandInState,
  type ResultHandIn,
} from "../SurveyQuestionnaireResultsCalculation.types";

interface ReachedState extends ResultHandIn {
  run: number; // the run the state belongs to
}

// Steps 1 and 3 of a run: the hand-in is sent when the run starts, and once
// the result is stored it is waited for: calculated by the API, or here when
// the API does not do it in time (`loadResult`). Every run sends the
// hand-in that was built when the phase opened - it is never changed to get
// it accepted, and a result that already exists counts as stored - so a
// retry and a refresh simply start from the hand-in again.
//
// The API refuses the answers to a quiz that was replaced by a newer version
// with the same reply as those to a quiz that was withdrawn. So a refusal is
// followed by a look for that version.
//
// The result state of the session follows the run; that is all the frame
// reads. A run that is left - the phase is over, or a retry replaced it - is
// cancelled: its requests are aborted, its timers cleared, its outcome
// ignored.
//
// A local run (`LocalSessionContext`) hands nothing in: its result is
// calculated in the browser, so the run is calculated at once.
export const useResultHandIn = (
  {
    survey,
    session: { session, setResultState },
  }: Pick<SurveyPhaseContentProps, "survey" | "session">,
  run: number,
): ResultHandIn => {
  const { id, projectId, createdAt } = survey;
  const isLocal = use(LocalSessionContext) !== undefined;
  const [input] = useState(() => buildResultInput(survey, session));
  const [answeredSurvey] = useState(survey);
  const [reached, setReached] = useState<ReachedState>({
    run,
    state: HandInState.Sending,
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const reach = (state: HandInState, newerSurveyId?: string) => {
      setReached({ run, state, newerSurveyId });
      setResultState(RESULT_STATES[state]);
    };

    const handIn = async () => {
      const outcome = await sendHandIn(input, signal);

      if (signal.aborted) return;

      if (outcome === CreateResultOutcome.Refused) {
        const newerSurveyId = await findNewerSurveyId(
          { id, projectId, createdAt },
          { signal, timeoutMs: CREATE_RESULT_TIMEOUT_MS },
        );

        if (signal.aborted) return;

        if (newerSurveyId !== undefined) {
          reach(HandInState.Replaced, newerSurveyId);

          return;
        }
      }

      if (outcome !== CreateResultOutcome.Stored) {
        reach(HandInState.NotSaved);

        return;
      }

      reach(HandInState.Created);

      const load = await loadResult(input.sessionId, answeredSurvey, {
        signal,
        isKnownStored: true,
      });

      if (!signal.aborted) {
        reach(
          isResultCalculated(load)
            ? HandInState.Calculated
            : HandInState.NotReady,
        );
      }
    };

    if (isLocal) {
      reach(HandInState.Calculated);

      return;
    }

    setResultState(RESULT_STATES[HandInState.Sending]);
    handIn();

    return () => controller.abort();
  }, [
    id,
    projectId,
    createdAt,
    input,
    answeredSurvey,
    isLocal,
    run,
    setResultState,
  ]);

  // A new run is sending from the render that starts it.
  return reached.run === run ? reached : { state: HandInState.Sending };
};
