import type { JsonStorage } from "@/types/storage";

import { readOwnResults } from "./readOwnResults";

// The newest result of a quiz handed in from this browser. Nothing when none
// was.
export const findOwnResult = (
  storage: JsonStorage<unknown>,
  surveyId: string,
): string | undefined =>
  readOwnResults(storage).find((own) => own.surveyId === surveyId)?.resultId;
