import { useCallback, useEffect, useState } from "react";

import type { ShortResults } from "@/types/short-results";
import { ResultLoadStatus, type Survey } from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { getShortResults } from "@/utils/short-results/getShortResults";
import { loadResult } from "@/utils/survey/result/loadResult";

interface StoredShortResults {
  results?: ShortResults; // absent while the result is read
  hasFailed: boolean;
  retry: () => void;
}

// The card of a stored result, read when the phase opens and again on a
// retry. A result that is missing, or not calculated, is a failed read: the
// phase opens only once the result was found calculated. Without an
// identifier nothing is read.
export const useStoredShortResults = (
  survey: Survey,
  resultId: string | undefined,
): StoredShortResults => {
  const [attempt, setAttempt] = useState(0);
  const [results, setResults] = useState<ShortResults>();
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (resultId === undefined) return;

    const controller = new AbortController();

    loadResult(resultId, survey, { signal: controller.signal }).then((load) => {
      if (controller.signal.aborted) return;

      if (load.status === ResultLoadStatus.Ready && load.result.isCalculated) {
        setResults(getShortResults(resolveResult(survey, load.result)));
      } else {
        setHasFailed(true);
      }
    });

    return () => controller.abort();
  }, [survey, resultId, attempt]);

  const retry = useCallback(() => {
    setHasFailed(false);
    setAttempt((current) => current + 1);
  }, []);

  return { results, hasFailed, retry };
};
