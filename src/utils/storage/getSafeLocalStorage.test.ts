import { afterEach, describe, expect, it, vi } from "vitest";

import { getSafeLocalStorage } from "./getSafeLocalStorage";

const refuse = () => {
  throw new DOMException("The operation is insecure.", "SecurityError");
};

describe("getSafeLocalStorage()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    sessionStorage.clear();
    localStorage.clear();
  });

  describe("given a browser with storage", () => {
    it("writes to the storage shared by the tabs and reads from it", () => {
      const storage = getSafeLocalStorage();

      storage?.setItem("key", "value");

      expect(localStorage.getItem("key")).toBe("value");
      expect(storage?.getItem("key")).toBe("value");
    });

    it("finds nothing under a key that was never written", () => {
      expect(getSafeLocalStorage()?.getItem("missing")).toBeNull();
    });

    it("removes what was written", () => {
      const storage = getSafeLocalStorage();

      storage?.setItem("key", "value");
      storage?.removeItem("key");

      expect(localStorage.getItem("key")).toBeNull();
    });

    it("never writes to the storage of the tab", () => {
      getSafeLocalStorage()?.setItem("key", "value");

      expect(sessionStorage).toHaveLength(0);
    });
  });

  describe("given storage whose calls throw", () => {
    it("finds nothing when a read throws", () => {
      localStorage.setItem("key", "value");
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(refuse);

      expect(getSafeLocalStorage()?.getItem("key")).toBeNull();
    });

    it("drops a write that throws - the storage is full", () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new DOMException("The quota is exceeded.", "QuotaExceededError");
      });
      const storage = getSafeLocalStorage();

      expect(() => storage?.setItem("key", "value")).not.toThrow();
      expect(localStorage.getItem("key")).toBeNull();
    });

    it("drops a removal that throws", () => {
      localStorage.setItem("key", "value");
      vi.spyOn(Storage.prototype, "removeItem").mockImplementation(refuse);
      const storage = getSafeLocalStorage();

      expect(() => storage?.removeItem("key")).not.toThrow();
    });
  });

  describe("given no storage at all", () => {
    it("returns nothing when the browser refuses the storage itself", () => {
      vi.spyOn(globalThis, "localStorage", "get").mockImplementation(refuse);

      expect(getSafeLocalStorage()).toBeUndefined();
    });

    it("returns nothing where there is no browser", () => {
      vi.stubGlobal("localStorage", undefined);

      expect(getSafeLocalStorage()).toBeUndefined();
    });
  });
});
