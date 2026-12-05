import { afterEach, describe, expect, it, vi } from "vitest";

import { getSafeLocalStorage } from "./getSafeLocalStorage";

const refuse = () => {
  throw new DOMException("The operation is insecure.", "SecurityError");
};

describe("getSafeLocalStorage()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
    sessionStorage.clear();
  });

  describe("given a browser with storage", () => {
    it("writes to the storage kept between visits and reads from it", () => {
      const storage = getSafeLocalStorage();

      storage?.setItem("key", "value");

      expect(localStorage.getItem("key")).toBe("value");
      expect(storage?.getItem("key")).toBe("value");
      expect(sessionStorage).toHaveLength(0);
    });

    it("removes what was written", () => {
      const storage = getSafeLocalStorage();

      storage?.setItem("key", "value");
      storage?.removeItem("key");

      expect(localStorage.getItem("key")).toBeNull();
    });
  });

  describe("given storage whose calls throw", () => {
    it("finds nothing, and drops writes and removals without throwing", () => {
      vi.spyOn(Storage.prototype, "getItem").mockImplementation(refuse);
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
      vi.spyOn(Storage.prototype, "removeItem").mockImplementation(refuse);
      const storage = getSafeLocalStorage();

      expect(storage?.getItem("key")).toBeNull();
      expect(() => storage?.setItem("key", "value")).not.toThrow();
      expect(() => storage?.removeItem("key")).not.toThrow();
    });
  });

  describe("given a browser that refuses the storage itself", () => {
    it("returns nothing", () => {
      vi.spyOn(globalThis, "localStorage", "get").mockImplementation(refuse);

      expect(getSafeLocalStorage()).toBeUndefined();
    });
  });
});
