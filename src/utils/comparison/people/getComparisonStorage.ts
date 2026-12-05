import type { JsonStorage } from "@/types/storage";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";
import { withMemory } from "@/utils/storage/withMemory";

let comparisonStorage: JsonStorage<unknown> | undefined;

// Where comparisons are kept: the storage shared by the tabs of the browser,
// with every value also in memory, so a browser that refuses a write - full,
// or in private mode - loses nothing while the page lives. Without that
// storage, in memory only. One for the whole page.
export const getComparisonStorage = (): JsonStorage<unknown> => {
  if (!comparisonStorage) {
    const storage = getSafeLocalStorage();

    comparisonStorage = toJsonStorage(
      storage ? withMemory(storage) : createMemoryStorage(),
    );
  }

  return comparisonStorage;
};
