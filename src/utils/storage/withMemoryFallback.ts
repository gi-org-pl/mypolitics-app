import type { TextStorage } from "@/types/storage";

import { createMemoryStorage } from "./createMemoryStorage";

// Reads and writes the storage it is given, and keeps a value in memory only
// when the storage refused to write it - full, or limited by the browser's
// privacy settings - so its caller loses nothing. Unlike withMemory, what the
// storage holds comes first: a storage shared by the tabs shows every tab
// what another one wrote since.
export const withMemoryFallback = (storage: TextStorage): TextStorage => {
  const memory = createMemoryStorage();

  return {
    getItem: (key) => memory.getItem(key) ?? storage.getItem(key),
    setItem: (key, value) => {
      storage.setItem(key, value);

      if (storage.getItem(key) === value) {
        memory.removeItem(key);
      } else {
        memory.setItem(key, value);
      }
    },
    removeItem: (key) => {
      memory.removeItem(key);
      storage.removeItem(key);
    },
  };
};
