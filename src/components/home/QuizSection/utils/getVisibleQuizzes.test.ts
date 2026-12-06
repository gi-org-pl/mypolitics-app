import { describe, expect, it } from "vitest";

import type { QuizCategory } from "@/types/home";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getVisibleQuizzes } from "./getVisibleQuizzes";

const createQuiz = (slug: string, category: QuizCategory) =>
  createCatalogueQuiz({ slug, category });

const ELECTORAL = createQuiz("electoral", "electoral");
const SOCIAL = createQuiz("social", "social");
const ELECTORAL_TOO = createQuiz("electoral-too", "electoral");
const QUIZZES = [ELECTORAL, SOCIAL, ELECTORAL_TOO];

describe("getVisibleQuizzes", () => {
  describe("when the tab is all", () => {
    it("returns every quiz", () => {
      expect(getVisibleQuizzes(QUIZZES, "all")).toEqual(QUIZZES);
    });
  });

  describe("when the tab is a category", () => {
    it("returns the electoral quizzes in the order of the list", () => {
      expect(getVisibleQuizzes(QUIZZES, "electoral")).toEqual([
        ELECTORAL,
        ELECTORAL_TOO,
      ]);
    });

    it("returns the social quizzes in the order of the list", () => {
      expect(getVisibleQuizzes(QUIZZES, "social")).toEqual([SOCIAL]);
    });

    it("returns an empty list when no quiz is in the category", () => {
      expect(getVisibleQuizzes([ELECTORAL], "social")).toEqual([]);
    });
  });

  describe("when the list is empty", () => {
    it("returns an empty list on every tab", () => {
      expect(getVisibleQuizzes([], "all")).toEqual([]);
      expect(getVisibleQuizzes([], "electoral")).toEqual([]);
    });
  });
});
