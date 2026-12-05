import { describe, expect, it } from "vitest";
import { getOrientationResult } from "./getOrientationResult";
import { getOrientationScores } from "./getOrientationScores";
import { coveredQuiz, orientationQuiz } from "./orientation.fixtures";

describe("getOrientationResult()", () => {
  describe("given an orientation with answers to enough of the quiz", () => {
    it("returns its scores and the first answer of each question it has", () => {
      expect(getOrientationResult(coveredQuiz, "left")).toEqual({
        scores: getOrientationScores(coveredQuiz, "left"),
        answers: [
          { questionId: "q1", answerId: "q1-a1" },
          { questionId: "q2", answerId: "q2-a1" },
        ],
      });
    });
  });

  describe("given an orientation with answers to less than 80% of the quiz", () => {
    it("returns no result", () => {
      expect(getOrientationResult(orientationQuiz, "left")).toBeUndefined();
    });
  });
});
