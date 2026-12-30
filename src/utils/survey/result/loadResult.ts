import {
  type ResultLoadResult,
  ResultLoadStatus,
  type StoredResultOptions,
  type Survey,
} from "@/types/survey";

import { readStoredResult } from "./readStoredResult";
import { toCalculatedResult } from "./toCalculatedResult";

// A result of a quiz the caller holds already: the API's own when it is
// calculated in time, and the same scores calculated here when it is not. A
// result that could not be read in time counts as a failed read.
export const loadResult = async (
  resultId: string,
  survey: Survey,
  options: Omit<StoredResultOptions, "surveyId">,
): Promise<ResultLoadResult> => {
  const load = await readStoredResult(resultId, {
    ...options,
    surveyId: survey.id,
  });

  return load?.status === ResultLoadStatus.Ready
    ? { ...load, result: await toCalculatedResult(load.result, survey) }
    : (load ?? { status: ResultLoadStatus.Failed });
};
