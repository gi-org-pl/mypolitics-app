import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";

import { createCatalogueQuiz } from "./createCatalogueQuiz";

describe("createCatalogueQuiz", () => {
  describe("when it gets nothing", () => {
    it("returns a social quiz with three orientations and every fact", () => {
      const quiz = createCatalogueQuiz();

      expect(readQuizText(quiz.name, i18n)).toBe("Quiz Tożsamościowy");
      expect(quiz).toMatchObject({
        slug: "mypolitics",
        category: "social",
        questionCount: 102,
        minutes: 15,
        takers: 398_053,
      });
      expect(quiz.orientations).toHaveLength(3);
    });
  });

  describe("when it gets fields", () => {
    it("replaces them, with the name as plain text", () => {
      const quiz = createCatalogueQuiz({
        name: "Wyborczy 2023",
        slug: "wyborczy-2023",
        takers: undefined,
      });

      expect(readQuizText(quiz.name, i18n)).toBe("Wyborczy 2023");
      expect(quiz.slug).toBe("wyborczy-2023");
      expect(quiz.takers).toBeUndefined();
    });
  });
});
