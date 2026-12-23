import { describe, expect, it } from "vitest";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import { hasPlaceNames } from "./hasPlaceNames";

const { topLeft } = DEFAULT_COMPASS_QUADRANTS;

describe("hasPlaceNames()", () => {
  describe("given a name of a quadrant or of the centre", () => {
    it("is true", () => {
      expect(
        hasPlaceNames({ topLeft: { ...topLeft, names: { extreme: "Osada" } } }),
      ).toBe(true);
      expect(hasPlaceNames(DEFAULT_COMPASS_QUADRANTS, "Centrum")).toBe(true);
    });
  });

  describe("given only colours, blanks or nothing", () => {
    it("is false", () => {
      expect(hasPlaceNames(DEFAULT_COMPASS_QUADRANTS)).toBe(false);
      expect(
        hasPlaceNames({ topLeft: { ...topLeft, names: { extreme: " " } } }),
      ).toBe(false);
      expect(hasPlaceNames(undefined)).toBe(false);
    });
  });
});
