import { use, useEffect, useMemo, useRef } from "react";

import type { SurveyShortResultsProps } from "@/components/survey/SurveyShortResults/SurveyShortResults.types";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { getSurveyBackground } from "@/utils/quiz-background/getSurveyBackground";
import { getCardFileName } from "@/utils/short-results/getCardFileName";
import { isShortResultsEmpty } from "@/utils/short-results/isShortResultsEmpty";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

import { getLocalShortResults } from "./getLocalShortResults";
import { useStoredShortResults } from "./useStoredShortResults";

// What the short results phase shows: the card of the result of this session.
// A local run (`LocalSessionContext`) stores no result, so its card is
// calculated here; every other is read from the API, as the full result is.
// A card with nothing on it is not shown: the full result opens instead.
export const useShortResults = ({
  survey,
  session: { session },
  onLeave,
}: SurveyPhaseContentProps): SurveyShortResultsProps => {
  const isLocal = use(LocalSessionContext) !== undefined;
  const local = useMemo(
    () => (isLocal ? getLocalShortResults(survey, session) : undefined),
    [isLocal, survey, session],
  );
  const stored = useStoredShortResults(
    survey,
    isLocal ? undefined : session.id,
  );
  const background = useMemo(() => getSurveyBackground(survey), [survey]);
  const hasLeft = useRef(false);
  const results = local ?? stored.results;
  const isEmpty = results !== undefined && isShortResultsEmpty(results);

  useEffect(() => {
    if (isEmpty && !hasLeft.current) {
      hasLeft.current = true;
      onLeave();
    }
  }, [isEmpty, onLeave]);

  return {
    results: isEmpty ? undefined : results,
    hasFailed: stored.hasFailed,
    quizName: survey.name ?? "",
    background,
    tags: survey.tags,
    fileName: getCardFileName(survey),
    onRetry: stored.retry,
    onSeeResults: onLeave,
  };
};
