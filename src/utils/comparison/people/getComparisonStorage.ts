import type { JsonStorage } from "@/types/storage";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";
import { withMemoryFallback } from "@/utils/storage/withMemoryFallback";

let comparisonStorage: JsonStorage<unknown> | undefined;

// Where comparisons are kept, and the results handed in from this browser
// that they can be joined with: the storage shared by the tabs of the
// browser, read first, so a change made in another tab is seen here; a value
// the browser refuses to write - full, or in private mode - is kept in
// memory, so nothing is lost while the page lives. Without that storage, in
// memory only. One for the whole page.
export const getComparisonStorage = (): JsonStorage<unknown> => {
  if (!comparisonStorage) {
    const storage = getSafeLocalStorage();

    comparisonStorage = toJsonStorage(
      storage ? withMemoryFallback(storage) : createMemoryStorage(),
    );
  }

  return comparisonStorage;
};
