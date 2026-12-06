import { describe, expect, it } from "vitest";

import {
  BUDGET_PAGES,
  INITIAL_SCRIPT_BUDGET_BYTES,
  INITIAL_SCRIPT_TARGET_BYTES,
} from "./budget";

describe("the JavaScript budget", () => {
  it("never allows more than the last measured size with its room", () => {
    expect(INITIAL_SCRIPT_BUDGET_BYTES).toBeLessThanOrEqual(
      Math.round(254.3 * 1024),
    );
  });

  it("keeps the target of #295 below the budget", () => {
    expect(INITIAL_SCRIPT_TARGET_BYTES).toBe(170 * 1024);
    expect(INITIAL_SCRIPT_TARGET_BYTES).toBeLessThanOrEqual(
      INITIAL_SCRIPT_BUDGET_BYTES,
    );
  });

  it("is measured on the empty shell every other address starts from", () => {
    expect(BUDGET_PAGES).toEqual(["__spa-fallback.html"]);
  });
});
