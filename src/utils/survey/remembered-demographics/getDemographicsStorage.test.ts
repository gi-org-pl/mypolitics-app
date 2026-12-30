import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const refuse = () => {
  throw new DOMException("The operation is insecure.", "SecurityError");
};

// The storage is made once per page, so every test loads a fresh module.
const loadGetDemographicsStorage = async () =>
  (await import("./getDemographicsStorage")).getDemographicsStorage;

describe("getDemographicsStorage()", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("given a browser with storage keeps texts there, in one storage per page", async () => {
    const getDemographicsStorage = await loadGetDemographicsStorage();

    getDemographicsStorage().setItem("key", "text");

    expect(localStorage.getItem("key")).toBe("text");
    expect(getDemographicsStorage()).toBe(getDemographicsStorage());
  });

  it("given a browser that refuses writes keeps texts in memory", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
    const getDemographicsStorage = await loadGetDemographicsStorage();

    getDemographicsStorage().setItem("key", "text");

    expect(localStorage.getItem("key")).toBeNull();
    expect(getDemographicsStorage().getItem("key")).toBe("text");
  });

  it("given no storage at all keeps texts in memory", async () => {
    vi.stubGlobal("localStorage", undefined);
    const getDemographicsStorage = await loadGetDemographicsStorage();

    getDemographicsStorage().setItem("key", "text");

    expect(getDemographicsStorage().getItem("key")).toBe("text");
  });
});
