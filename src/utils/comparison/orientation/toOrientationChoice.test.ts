import { describe, expect, it } from "vitest";

import { orientationQuiz } from "./orientation.fixtures";
import { toOrientationChoice } from "./toOrientationChoice";

const [left, right] = orientationQuiz.orientations;
const result = {
  scores: {
    [left.id]: { points: 3, maximum: 4 },
    [right.id]: { points: 0, maximum: 0 },
  },
};

describe("toOrientationChoice()", () => {
  describe("given an orientation the result scored", () => {
    it("gives the match the result's ranking gives it, and its coverage", () => {
      expect(toOrientationChoice(orientationQuiz, result, left)).toEqual({
        orientation: left,
        score: 75,
        coverage: { answered: 2, total: 3, share: 2 / 3 },
      });
    });
  });

  describe("given an orientation the quiz gave nothing to score", () => {
    it("has no score", () => {
      expect(
        toOrientationChoice(orientationQuiz, result, right).score,
      ).toBeUndefined();
    });
  });
});
