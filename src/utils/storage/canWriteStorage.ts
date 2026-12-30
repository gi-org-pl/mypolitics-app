import { STORAGE_PROBE_KEY } from "@/constants/storage";
import type { TextStorage } from "@/types/storage";

// Whether the browser keeps what is written. A refused write is dropped
// without a word (`getSafeLocalStorage`), so one is made, read back and
// removed.
export const canWriteStorage = (storage: TextStorage | undefined): boolean => {
  if (!storage) return false;

  storage.setItem(STORAGE_PROBE_KEY, "1");

  const isKept = storage.getItem(STORAGE_PROBE_KEY) === "1";

  storage.removeItem(STORAGE_PROBE_KEY);

  return isKept;
};
