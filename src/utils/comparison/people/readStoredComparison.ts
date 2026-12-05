import { COMPARISON_STORAGE_KEY_PREFIX } from "@/constants/storage";
import type { StoredComparison } from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";

import { isStoredComparison } from "./isStoredComparison";

// The comparison kept for a result of the taker; nothing when there is none,
// or what is there is not a comparison.
export const readStoredComparison = (
  storage: JsonStorage<unknown>,
  takerResultId: string,
): StoredComparison | undefined => {
  const value = storage.getItem(
    `${COMPARISON_STORAGE_KEY_PREFIX}${takerResultId}`,
  );

  return isStoredComparison(value) ? value : undefined;
};
