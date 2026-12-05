import { COMPARISON_STORAGE_KEY_PREFIX } from "@/constants/storage";
import type { StoredComparison } from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";

// Keeps the comparison of a result of the taker - or, by a key with the link
// prefix, of a link opened by someone who is not in it; a comparison with
// nobody in it is removed instead.
export const writeStoredComparison = (
  storage: JsonStorage<unknown>,
  takerResultId: string,
  comparison: StoredComparison,
): void => {
  const key = `${COMPARISON_STORAGE_KEY_PREFIX}${takerResultId}`;

  if (comparison.people.length === 0) {
    storage.removeItem(key);
  } else {
    storage.setItem(key, comparison);
  }
};
