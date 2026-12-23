import { useLingui } from "@lingui/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { SurveyResultsCalculationProps } from "@/components/survey/SurveyResultsCalculation/SurveyResultsCalculation.types";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { isOneOf } from "@/utils/array/isOneOf";

import {
  FAILED_HAND_IN_STATES,
  RESULTS_CALCULATION_POOL,
} from "../SurveyQuestionnaireResultsCalculation.constants";
import { getLoaderCardState } from "./getLoaderCardState";
import { getLoaderLines } from "./getLoaderLines";
import { isReadyToLeave } from "./isReadyToLeave";
import { useLoaderLines } from "./useLoaderLines";
import { useResultHandIn } from "./useResultHandIn";
import { useResultLink } from "./useResultLink";

// The runs of the phase. A run starts when the phase appears, and a new one
// at every retry of a run that failed: its lines, its hand-in and the wait
// for its result start over, while the link request - made once per session -
// keeps what it ended with.
//
// A run that is ready goes on through `onFinish`, once; when the link could
// not be sent, the notice stands in for that and the see-results button goes
// on. When the quiz was replaced, starting over opens its newer version. The
// session is never cleared and nothing is opened here.
export const useResultsCalculation = ({
  survey,
  session,
  onFinish,
  onNewerVersionOpen,
}: SurveyPhaseContentProps): SurveyResultsCalculationProps => {
  const { i18n } = useLingui();
  const { locale } = i18n;
  const sessionId = session.session.id;
  const [run, setRun] = useState(0);
  const hasFinished = useRef(false);

  // `i18n` stays the same object when the language changes, so the language
  // itself is what the order depends on.
  const order = useMemo(
    () =>
      getLoaderLines(
        RESULTS_CALCULATION_POOL.map((line) => i18n._(line)),
        sessionId,
      ),
    [i18n, locale, sessionId],
  );
  const { state: handIn, newerSurveyId } = useResultHandIn(
    { survey, session },
    run,
  );
  const link = useResultLink(session, handIn);
  const { lines, hasStayedLongEnough } = useLoaderLines(order, run);
  const isReady = isReadyToLeave({ handIn, link, hasStayedLongEnough });
  const state = getLoaderCardState({ handIn, link, isReadyToLeave: isReady });
  const hasFailed = isOneOf(FAILED_HAND_IN_STATES, handIn);

  const finish = useCallback(() => {
    if (hasFinished.current) return;

    hasFinished.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    if (isReady && state === "running") {
      finish();
    }
  }, [isReady, state, finish]);

  // A retry is for a run that failed: a second press finds a run under way.
  const retry = useCallback(() => {
    if (hasFailed) {
      setRun((count) => count + 1);
    }
  }, [hasFailed]);

  const startOver = useCallback(() => {
    if (newerSurveyId !== undefined) {
      onNewerVersionOpen?.(newerSurveyId);
    }
  }, [newerSurveyId, onNewerVersionOpen]);

  return {
    state,
    lines,
    onRetry: retry,
    onStartOver: startOver,
    onSeeResults: finish,
  };
};
