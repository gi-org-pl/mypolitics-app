import type { StoredFlag } from "@/types/storage";

import { getSafeLocalStorage } from "./getSafeLocalStorage";

// A yes or no kept in the browser and shared by its tabs, no until it is set.
// Where the browser does not store it, it holds until the page is left.
export const createStoredFlag = (key: string): StoredFlag => {
  const listeners = new Set<() => void>();
  let unsaved = false;

  return {
    get: () => {
      const stored = getSafeLocalStorage()?.getItem(key);

      return stored ? stored === "true" : unsaved;
    },
    set: (value) => {
      getSafeLocalStorage()?.setItem(key, String(value));
      unsaved = value;

      for (const listener of listeners) listener();
    },
    subscribe: (onChange) => {
      // A storage that is cleared reports no key.
      const onStorage = (event: StorageEvent) => {
        if (event.key === key || event.key === null) onChange();
      };

      listeners.add(onChange);
      window.addEventListener("storage", onStorage);

      return () => {
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
};
