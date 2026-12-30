import { ResultLoadStatus } from "@/types/survey";
import { isResultId } from "@/utils/results/isResultId";
import { readStoredResult } from "@/utils/survey/result/readStoredResult";
import { toCalculatedResult } from "@/utils/survey/result/toCalculatedResult";

import {
  FAILED_STATE,
  NOT_FOUND_STATE,
  NOT_READY_STATE,
  UNREAD_RESULT_STATES,
} from "../ResultsScreen.constants";
import type { ResultsScreenState } from "../ResultsScreen.types";
import { readResultSurvey } from "./readResultSurvey";
import { toResultsScreenState } from "./toResultsScreenState";

// One loading of the screen, from the result on: the result, waited for until
// it is calculated, then the survey it names, in the given language. Two
// requests, one after the other, and nothing per module. A result the API did
// not calculate in time is calculated with that survey. It never throws: every
// way it can end is a state of the screen.
export const loadResultsScreen = async (
  resultId: string,
  language: string,
  signal: AbortSignal,
): Promise<ResultsScreenState> => {
  if (!isResultId(resultId)) return NOT_FOUND_STATE;

  const read = await readStoredResult(resultId, { signal });

  if (read === undefined) return NOT_READY_STATE;

  if (read.status !== ResultLoadStatus.Ready)
    return UNREAD_RESULT_STATES[read.status];

  const survey = await readResultSurvey(read.result, language, signal);

  if (!survey) return FAILED_STATE;

  const result = await toCalculatedResult(read.result, survey);

  return result.isCalculated
    ? toResultsScreenState(survey, result)
    : NOT_READY_STATE;
};
