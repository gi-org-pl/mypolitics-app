import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import { matchesDifferenceFilter } from "./matchesDifferenceFilter";

describe("matchesDifferenceFilter()", () => {
  describe("given the filter of differences", () => {
    it("lists questions answered differently only", () => {
      expect(matchesDifferenceFilter(2, DifferenceFilter.Difference)).toBe(
        true,
      );
      expect(matchesDifferenceFilter(0, DifferenceFilter.Difference)).toBe(
        false,
      );
      expect(
        matchesDifferenceFilter(undefined, DifferenceFilter.Difference),
      ).toBe(false);
    });
  });

  describe("given the filter of agreement", () => {
    it("lists questions answered the same only", () => {
      expect(matchesDifferenceFilter(0, DifferenceFilter.Agreement)).toBe(true);
      expect(matchesDifferenceFilter(1, DifferenceFilter.Agreement)).toBe(
        false,
      );
      expect(
        matchesDifferenceFilter(undefined, DifferenceFilter.Agreement),
      ).toBe(false);
    });
  });

  describe("given the filter of all questions", () => {
    it("lists every question", () => {
      expect(matchesDifferenceFilter(3, DifferenceFilter.All)).toBe(true);
      expect(matchesDifferenceFilter(undefined, DifferenceFilter.All)).toBe(
        true,
      );
    });
  });
});
