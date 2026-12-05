import type { JsonStorage } from "@/types/storage";

import { readOwnResults } from "./readOwnResults";

// Whether a result was handed in from this browser.
export const isOwnResult = (
  storage: JsonStorage<unknown>,
  resultId: string,
): boolean => {
  const id = resultId.toLowerCase();

  return readOwnResults(storage).some(
    (own) => own.resultId.toLowerCase() === id,
  );
};
