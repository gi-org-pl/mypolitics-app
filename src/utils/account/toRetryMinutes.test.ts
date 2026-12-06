import { describe, expect, it } from "vitest";

import { toRetryMinutes } from "./toRetryMinutes";

describe("toRetryMinutes", () => {
  describe("given seconds", () => {
    it("rounds them up to whole minutes", () => {
      expect(toRetryMinutes(61)).toBe(2);
      expect(toRetryMinutes(720)).toBe(12);
    });

    it("never says less than a minute", () => {
      expect(toRetryMinutes(0)).toBe(1);
      expect(toRetryMinutes(5)).toBe(1);
    });
  });

  describe("given no seconds", () => {
    it("says nothing", () => {
      expect(toRetryMinutes(undefined)).toBeUndefined();
      expect(toRetryMinutes(Number.NaN)).toBeUndefined();
    });
  });
});
