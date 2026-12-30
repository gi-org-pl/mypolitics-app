import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useRankedResults } from "./useRankedResults";

const rank = (...results: [name: string, value?: number][]) =>
  renderHookWithI18n(() =>
    useRankedResults(
      results.map(([name, value], index) => ({
        orientation: createOrientation(`o${index}`, name),
        value,
      })),
    ),
  ).result.current.map(({ name, place, isTied }) => [name, place, isTied]);

describe("useRankedResults()", () => {
  describe("given results in any order", () => {
    it("returns them the highest first, without the ones that have no value", () => {
      expect(rank(["Lew", 20], ["Orzeł"], ["Tygrys", 60])).toEqual([
        ["Tygrys", 1, false],
        ["Lew", 2, false],
      ]);
    });
  });

  describe("given results that show the same percent", () => {
    it("gives them the same place, and the next one the place after both", () => {
      expect(rank(["Lew", 51.4], ["Orzeł", 50.8], ["Tygrys", 40])).toEqual([
        ["Lew", 1, true],
        ["Orzeł", 1, true],
        ["Tygrys", 3, false],
      ]);
    });
  });

  describe("given a result with no name", () => {
    it("calls it by a neutral word", () => {
      expect(rank(["  ", 51])).toEqual([["Wynik", 1, false]]);
    });
  });
});
