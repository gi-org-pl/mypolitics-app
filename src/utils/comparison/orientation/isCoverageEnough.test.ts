import { describe, expect, it } from "vitest";

import { isCoverageEnough } from "./isCoverageEnough";

const coverage = (answered: number, total: number) => ({
  answered,
  total,
  share: answered / total,
});

describe("isCoverageEnough()", () => {
  describe("given exactly 80% of the questions", () => {
    it("is enough", () => {
      expect(isCoverageEnough(coverage(80, 100))).toBe(true);
    });
  });

  describe("given every question", () => {
    it("is enough", () => {
      expect(isCoverageEnough(coverage(102, 102))).toBe(true);
    });
  });

  describe("given less than 80%", () => {
    it("is not enough", () => {
      expect(isCoverageEnough(coverage(79, 100))).toBe(false);
      expect(isCoverageEnough(coverage(42, 102))).toBe(false);
    });
  });
});
