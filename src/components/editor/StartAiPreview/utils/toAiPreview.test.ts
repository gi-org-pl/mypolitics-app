import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import {
  createEmptyQuiz,
  createReadySampleQuiz,
} from "@/utils/quiz-draft/sampleQuiz";

import { toAiPreview } from "./toAiPreview";

describe("toAiPreview()", () => {
  describe("given a quiz with more than the preview shows", () => {
    const preview = toAiPreview(createReadySampleQuiz(), i18n);

    it("takes the title", () => {
      expect(preview.title).toBe("Jakie miasto chcesz?");
    });

    it("takes the first twelve orientations as the app draws them, and counts the rest", () => {
      expect(preview.orientations).toHaveLength(12);
      expect(preview.orientations[0]).toMatchObject({
        name: "Komitet Zielone Miasto",
        color: expect.any(String),
      });
      expect(preview.moreOrientations).toBe(8);
    });

    it("takes the texts of the first three questions, and counts the rest", () => {
      expect(preview.questions).toEqual([
        "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
        "Miasto powinno budować nowe parkingi zamiast ścieżek rowerowych.",
        "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.",
      ]);
      expect(preview.moreQuestions).toBe(3);
    });

    it("names every module by its type", () => {
      expect(preview.modules).toHaveLength(8);
      expect(preview.modules).toContain("Ranking");
      expect(preview.modules).toContain("Kompas");
    });
  });

  describe("given an empty quiz", () => {
    it("has nothing to show and nothing more to count", () => {
      expect(toAiPreview({ ...createEmptyQuiz(), copies: [] }, i18n)).toEqual({
        title: undefined,
        orientations: [],
        moreOrientations: 0,
        questions: [],
        moreQuestions: 0,
        modules: [],
      });
    });
  });

  describe("given a question without text", () => {
    it("takes a blank text for it", () => {
      const quiz = createReadySampleQuiz();

      quiz.questions[0].copies = [];

      expect(toAiPreview(quiz, i18n).questions[0]).toBe("");
    });
  });
});
