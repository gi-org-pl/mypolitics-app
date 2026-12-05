import { describe, expect, it } from "vitest";

import { DifferenceFilter } from "@/types/comparison";

import { countByDifferenceFilter } from "./countByDifferenceFilter";

describe("countByDifferenceFilter()", () => {
  describe("given the distances of the questions", () => {
    it("counts the questions each filter lists", () => {
      expect(countByDifferenceFilter([3, 0, undefined, 1, 0])).toEqual({
        [DifferenceFilter.Difference]: 2,
        [DifferenceFilter.Agreement]: 2,
        [DifferenceFilter.All]: 5,
      });
    });
  });

  describe("given no question", () => {
    it("counts nothing", () => {
      expect(countByDifferenceFilter([])).toEqual({
        [DifferenceFilter.Difference]: 0,
        [DifferenceFilter.Agreement]: 0,
        [DifferenceFilter.All]: 0,
      });
    });
  });
});
