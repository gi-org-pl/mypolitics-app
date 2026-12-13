import { describe, expect, it } from "vitest";

import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getQuizFinderScore } from "./getQuizFinderScore";

// Topic (weight 2), result (1), time (2).
const quiz = createCatalogueQuiz({
  tags: ["history"],
  resultKinds: ["ideology"],
  minutes: 15,
});

describe("getQuizFinderScore()", () => {
  describe("given answers the quiz meets", () => {
    it("adds every question's weight times the match", () => {
      expect(
        getQuizFinderScore(quiz, QUIZ_FINDER_QUESTIONS, [
          "history",
          "ideology",
          "short",
        ]),
      ).toBe(2 + 1 + 2 * 0.5);
    });
  });

  describe("given answers that ask nothing or are not there", () => {
    it("scores nothing for them", () => {
      expect(
        getQuizFinderScore(quiz, QUIZ_FINDER_QUESTIONS, ["any", "unknown"]),
      ).toBe(0);
      expect(getQuizFinderScore(quiz, QUIZ_FINDER_QUESTIONS, [])).toBe(0);
    });
  });
});
