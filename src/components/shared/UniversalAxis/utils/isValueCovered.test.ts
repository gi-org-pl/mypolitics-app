import { describe, expect, it } from "vitest";

import { isValueCovered } from "./isValueCovered";

describe("isValueCovered()", () => {
  describe("given a marker at the end of a start fill", () => {
    it("covers its number", () => {
      expect(isValueCovered("start", 60, [55], 10)).toBe(true);
      expect(isValueCovered("start", 60, [69], 10)).toBe(true);
    });
  });

  describe("given markers away from it", () => {
    it("leaves the number", () => {
      expect(isValueCovered("start", 60, [20, 90], 10)).toBe(false);
      expect(isValueCovered("start", 60, [], 10)).toBe(false);
    });
  });

  describe("given an end fill", () => {
    it("measures from the end of the bar", () => {
      // A fill of 30% from the end ends at 70% of the bar.
      expect(isValueCovered("end", 30, [72], 10)).toBe(true);
      expect(isValueCovered("end", 30, [30], 10)).toBe(false);
    });
  });
});
