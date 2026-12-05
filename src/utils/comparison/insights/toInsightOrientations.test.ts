import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { toInsightOrientations } from "./toInsightOrientations";

const liberal = createOrientation("liberal", "Liberał");
const green = createOrientation("green", "Zielony");
const orientations = [liberal, green];

describe("toInsightOrientations()", () => {
  describe("given everyone's scores", () => {
    it("gives each orientation the value of each person and their spread", () => {
      expect(
        toInsightOrientations(orientations, [
          {
            liberal: { points: 3, maximum: 4 },
            green: { points: 1, maximum: 4 },
          },
          {
            liberal: { points: 1, maximum: 4 },
            green: { points: 1, maximum: 3 },
          },
        ]),
      ).toEqual([
        { orientation: liberal, values: [75, 25], spread: 50 },
        { orientation: green, values: [25, 33], spread: 8 },
      ]);
    });
  });

  describe("given an orientation someone has no value of", () => {
    it("leaves it out", () => {
      expect(
        toInsightOrientations(orientations, [
          { liberal: { points: 1, maximum: 2 } },
          {
            liberal: { points: 2, maximum: 2 },
            green: { points: 0, maximum: 0 },
          },
        ]),
      ).toEqual([{ orientation: liberal, values: [50, 100], spread: 50 }]);
    });
  });

  describe("given a person with no scores", () => {
    it("leaves nothing to pick", () => {
      expect(
        toInsightOrientations(orientations, [
          { liberal: { points: 1, maximum: 2 } },
          undefined,
        ]),
      ).toEqual([]);
    });
  });
});
