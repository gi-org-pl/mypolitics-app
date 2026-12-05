import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const refuse = () => {
  throw new DOMException("The operation is insecure.", "SecurityError");
};

// The storage is made once per page, so every test loads a fresh module.
const loadGetComparisonStorage = async () =>
  (await import("./getComparisonStorage")).getComparisonStorage;

describe("getComparisonStorage()", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  describe("given a browser with storage", () => {
    it("keeps values as JSON in the storage shared by the tabs", async () => {
      const getComparisonStorage = await loadGetComparisonStorage();

      getComparisonStorage().setItem("key", { value: 1 });

      expect(localStorage.getItem("key")).toBe('{"value":1}');
      expect(getComparisonStorage().getItem("key")).toEqual({ value: 1 });
    });

    it("reads what another tab wrote since", async () => {
      const getComparisonStorage = await loadGetComparisonStorage();

      getComparisonStorage().setItem("key", { value: 1 });
      localStorage.setItem("key", '{"value":2}');

      expect(getComparisonStorage().getItem("key")).toEqual({ value: 2 });
    });

    it("returns the same storage every time", async () => {
      const getComparisonStorage = await loadGetComparisonStorage();

      expect(getComparisonStorage()).toBe(getComparisonStorage());
    });
  });

  describe("given a browser that refuses writes - private mode", () => {
    it("keeps the values in memory", async () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
      const getComparisonStorage = await loadGetComparisonStorage();

      getComparisonStorage().setItem("key", { value: 1 });

      expect(localStorage.getItem("key")).toBeNull();
      expect(getComparisonStorage().getItem("key")).toEqual({ value: 1 });
    });
  });

  describe("given no storage at all", () => {
    it("keeps the values in memory", async () => {
      vi.stubGlobal("localStorage", undefined);
      const getComparisonStorage = await loadGetComparisonStorage();

      getComparisonStorage().setItem("key", { value: 1 });

      expect(getComparisonStorage().getItem("key")).toEqual({ value: 1 });
    });
  });
});
