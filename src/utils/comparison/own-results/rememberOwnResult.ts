import { OWN_RESULTS_LIMIT } from "@/constants/comparison";
import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";
import type { OwnResult } from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";

import { readOwnResults } from "./readOwnResults";

// Keeps a result handed in from this browser as the newest one. A result
// kept before moves to the front, and the oldest ones beyond the limit are
// forgotten.
export const rememberOwnResult = (
  storage: JsonStorage<unknown>,
  { surveyId, resultId }: OwnResult,
): void => {
  const id = resultId.toLowerCase();
  const others = readOwnResults(storage).filter(
    (own) => own.resultId.toLowerCase() !== id,
  );

  storage.setItem(
    OWN_RESULTS_STORAGE_KEY,
    [{ surveyId, resultId: id }, ...others].slice(0, OWN_RESULTS_LIMIT),
  );
};
