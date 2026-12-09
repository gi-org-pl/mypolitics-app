import { describe, expect, it } from "vitest";

import { FEATURED_QUIZ, HOME_QUIZZES } from "@/constants/home";

import { findHomeQuiz } from "./findHomeQuiz";

describe("findHomeQuiz()", () => {
  describe("given a slug of the home page", () => {
    it("finds the featured quiz and every quiz of the list, in any letter case", () => {
      expect(findHomeQuiz("MyPolitics")).toBe(FEATURED_QUIZ);
      for (const quiz of HOME_QUIZZES) {
        expect(findHomeQuiz(quiz.id)).toBe(quiz);
      }
    });
  });

  describe("given another slug", () => {
    it("finds nothing", () => {
      expect(findHomeQuiz("prezydencki2025")).toBeUndefined();
      expect(findHomeQuiz()).toBeUndefined();
    });
  });
});
