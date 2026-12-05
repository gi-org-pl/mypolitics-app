import type { TextStorage } from "@/types/storage";
import { safely } from "@/utils/function/safely";

// The storage the browser keeps between visits, with calls that never throw
// - or nothing, when the browser refuses it or there is no browser. A read
// that fails finds nothing and a write that fails is dropped.
export const getSafeLocalStorage = (): TextStorage | undefined => {
  const storage = safely<Storage | undefined>(
    () => globalThis.localStorage,
    undefined,
  );

  if (!storage) return undefined;

  return {
    getItem: (key) => safely(() => storage.getItem(key), null),
    setItem: (key, value) =>
      safely(() => storage.setItem(key, value), undefined),
    removeItem: (key) => safely(() => storage.removeItem(key), undefined),
  };
};
