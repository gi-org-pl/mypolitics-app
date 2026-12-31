import { afterEach, describe, expect, it, vi } from "vitest";

import { stopPosthog } from "./stopPosthog";

describe("stopPosthog()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("removes what an earlier visit kept, and nothing else", () => {
    localStorage.setItem("ph_phc_Test1_posthog", "{}");
    localStorage.setItem("__ph_opt_in_out_phc_Test1", "1");
    localStorage.setItem("mypolitics:consent", "{}");
    sessionStorage.setItem("ph_phc_Test1_window_id", "1");

    stopPosthog();

    expect(Object.keys(localStorage)).toEqual(["mypolitics:consent"]);
    expect(Object.keys(sessionStorage)).toEqual([]);
  });

  it("breaks nothing when the browser has no storage", () => {
    vi.stubGlobal("localStorage", undefined);
    vi.stubGlobal("sessionStorage", undefined);

    expect(stopPosthog).not.toThrow();
  });
});
