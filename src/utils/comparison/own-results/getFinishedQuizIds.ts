import type { OwnResult } from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";

import { readOwnResults } from "./readOwnResults";

// The identifiers of the quizzes finished in this browser: those a result was
// handed in for.
export const getFinishedQuizIds = (
  storage: JsonStorage<unknown>,
): ReadonlySet<OwnResult["surveyId"]> =>
  new Set(readOwnResults(storage).map(({ surveyId }) => surveyId));
