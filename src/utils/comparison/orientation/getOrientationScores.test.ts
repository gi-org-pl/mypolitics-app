import { describe, expect, it } from "vitest";
import { getOrientationScores } from "./getOrientationScores";
import { orientationQuiz } from "./orientation.fixtures";

describe("getOrientationScores()", () => {
  describe("given an orientation of the quiz", () => {
    // q1: its one answer gives "left" 1 of 1 and "right" 0 of 1.
    // q2: its two answers give "left" 2 of 2 and 1 of 2, averaged to 1.5 of 2,
    //     and "right" 0 of 1.
    // q3: it has no answer, so the question is left out.
    it("adds what its answers give, averaging several answers of a question", () => {
      expect(getOrientationScores(orientationQuiz, "left")).toEqual({
        left: { points: 2.5, maximum: 3 },
        right: { points: 0, maximum: 2 },
      });
    });
  });

  describe("given a category", () => {
    it("counts the questions of that category only", () => {
      expect(getOrientationScores(orientationQuiz, "left", "economy")).toEqual({
        left: { points: 1, maximum: 1 },
        right: { points: 0, maximum: 1 },
      });
      expect(getOrientationScores(orientationQuiz, "left", "ecology")).toEqual({
        left: { points: 1.5, maximum: 2 },
        right: { points: 0, maximum: 1 },
      });
    });
  });

  describe("given an orientation no answer lists", () => {
    it("gives no scores", () => {
      expect(getOrientationScores(orientationQuiz, "centre")).toEqual({});
    });
  });
});
