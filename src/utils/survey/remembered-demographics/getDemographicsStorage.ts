import type { TextStorage } from "@/types/storage";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { withMemoryFallback } from "@/utils/storage/withMemoryFallback";

let demographicsStorage: TextStorage | undefined;

// Where the demographics are remembered: the storage shared by the tabs of
// the browser. What it refuses to keep lasts until the page is left. One for
// the whole page.
export const getDemographicsStorage = (): TextStorage => {
  if (!demographicsStorage) {
    const storage = getSafeLocalStorage();

    demographicsStorage = storage
      ? withMemoryFallback(storage)
      : createMemoryStorage();
  }

  return demographicsStorage;
};
