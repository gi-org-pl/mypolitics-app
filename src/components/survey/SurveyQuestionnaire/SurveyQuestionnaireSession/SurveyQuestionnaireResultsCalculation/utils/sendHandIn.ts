import { createResult } from "@/services/api/client/createResult";
import { getResult } from "@/services/api/client/getResult";
import {
  CreateResultOutcome,
  type ResultInput,
  ResultLoadStatus,
} from "@/types/survey";

import { CREATE_RESULT_TIMEOUT_MS } from "../SurveyQuestionnaireResultsCalculation.constants";

// Step 1 of a run. A hand-in that got no answer - no connection, or no reply
// in time - is sent once more by itself; the second answer stands, whatever
// it is. A hand-in the API refused is not sent again: the same hand-in would
// be refused again. Nothing is sent once the run was left.
//
// The API can store the answers and still refuse the hand-in, when it cannot
// pass them on to be calculated. So a refusal stands only when the API does
// not have the result.
export const sendHandIn = async (
  input: ResultInput,
  signal: AbortSignal,
): Promise<CreateResultOutcome> => {
  const options = { signal, timeoutMs: CREATE_RESULT_TIMEOUT_MS };
  const first = await createResult(input, options);
  const outcome =
    first === CreateResultOutcome.Unreachable && !signal.aborted
      ? await createResult(input, options)
      : first;

  if (outcome !== CreateResultOutcome.Refused || signal.aborted) return outcome;

  const { status } = await getResult(input.sessionId, options);

  return status === ResultLoadStatus.Ready
    ? CreateResultOutcome.Stored
    : outcome;
};
