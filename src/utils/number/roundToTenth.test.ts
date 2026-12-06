import { describe, expect, it } from "vitest";

import { roundToTenth } from "./roundToTenth";

describe("roundToTenth()", () => {
  describe("given a number", () => {
    it("rounds it to one decimal place", () => {
      expect(roundToTenth(12.34)).toBe(12.3);
      expect(roundToTenth(12.36)).toBe(12.4);
      expect(roundToTenth(-3.06)).toBe(-3.1);
      expect(roundToTenth(7)).toBe(7);
    });
  });
});
