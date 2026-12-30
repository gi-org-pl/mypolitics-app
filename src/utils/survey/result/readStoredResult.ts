import {
  RESULT_READ_INTERVAL_MS,
  RESULT_WAIT_MS,
  RESULT_WAIT_TRIES,
} from "@/constants/survey";
import { getResult } from "@/services/api/client/getResult";
import {
  type ResultLoadResult,
  ResultLoadStatus,
  type StoredResultOptions,
  type SurveyResult,
} from "@/types/survey";
import { pollUntil } from "@/utils/function/pollUntil";

import { isResultOverdue } from "./isResultOverdue";

// How every screen reads a result: the one place that decides how long the
// calculation of the API is waited for. A result that is stored and not
// calculated yet is read again, a moment after each answer, until the API has
// calculated it or the tries are used up (`RESULT_WAIT_TRIES`). One that is
// overdue, or of another survey than the caller needs (`surveyId`), is not
// waited for. The wait then ends with the result as it is stored, and `toCalculatedResult` gives it its scores.
//
// Until a read finds the result, one that fails or finds none ends the wait,
// unless the caller knows it to be stored (`isKnownStored`). It answers with
// nothing when no read found the result in time, or the wait was left.
export const readStoredResult = async (
  resultId: string,
  { signal, surveyId, isKnownStored = false }: StoredResultOptions,
): Promise<ResultLoadResult | undefined> => {
  let stored: ResultLoadResult | undefined;
  let tries = 0;

  const isOfOtherSurvey = (result: SurveyResult): boolean =>
    surveyId !== undefined &&
    result.surveyId !== undefined &&
    result.surveyId !== surveyId;

  const isLastRead = (load: ResultLoadResult): boolean => {
    if (load.status === ResultLoadStatus.Ready) {
      stored = load;

      if (
        load.result.isCalculated ||
        isResultOverdue(load.result) ||
        isOfOtherSurvey(load.result)
      ) {
        return true;
      }
    }

    if (stored === undefined) return !isKnownStored;

    tries += 1;

    return tries >= RESULT_WAIT_TRIES;
  };

  const last = await pollUntil(
    (readSignal) => getResult(resultId, { signal: readSignal }),
    isLastRead,
    { intervalMs: RESULT_READ_INTERVAL_MS, limitMs: RESULT_WAIT_MS, signal },
  );

  return signal.aborted ? undefined : (stored ?? last);
};
