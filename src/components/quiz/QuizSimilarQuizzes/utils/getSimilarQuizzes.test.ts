import { describe, expect, it } from "vitest";

import type { QuizCategory } from "@/types/home";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getSimilarQuizzes } from "./getSimilarQuizzes";

const quiz = (slug: string, category: QuizCategory): QuizListEntry => ({
  ...createCatalogueQuiz({ slug, category }),
  surveyId: `survey-${slug}`,
  hasDetails: true,
});

const QUIZZES = [
  quiz("mypolitics", "social"),
  quiz("wyborczy-2023", "electoral"),
  quiz("eurowyborczy-2024", "electoral"),
  quiz("filozoficzny", "social"),
  quiz("preferencje-muzyczne", "social"),
  quiz("kraje-starozytne", "social"),
];
const NONE: ReadonlySet<string> = new Set();
const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("getSimilarQuizzes()", () => {
  describe("given a quiz of a category", () => {
    it("offers the others of its category first, then the rest, three at most", () => {
      expect(slugs(getSimilarQuizzes(QUIZZES, "filozoficzny", NONE))).toEqual([
        "mypolitics",
        "preferencje-muzyczne",
        "kraje-starozytne",
      ]);
      expect(slugs(getSimilarQuizzes(QUIZZES, "wyborczy-2023", NONE))).toEqual([
        "eurowyborczy-2024",
        "mypolitics",
        "filozoficzny",
      ]);
    });
  });

  describe("given the identity quiz", () => {
    it("never offers the quiz itself, whatever the letter case", () => {
      expect(
        slugs(getSimilarQuizzes(QUIZZES, "MyPolitics", NONE)),
      ).not.toContain("mypolitics");
    });
  });

  describe("given a page opened by the identifier of its quiz", () => {
    it("knows the quiz by it", () => {
      expect(
        slugs(getSimilarQuizzes(QUIZZES, "survey-wyborczy-2023", NONE)),
      ).toEqual(["eurowyborczy-2024", "mypolitics", "filozoficzny"]);
    });
  });

  describe("given a quiz the list does not have", () => {
    it("offers the listed quizzes in the order of the list", () => {
      expect(
        slugs(getSimilarQuizzes(QUIZZES, "prezydencki2025", NONE)),
      ).toEqual(["mypolitics", "wyborczy-2023", "eurowyborczy-2024"]);
    });
  });

  describe("given quizzes the person has finished", () => {
    it("offers them only when there is nothing else, in the same order", () => {
      const finished = new Set([
        "survey-mypolitics",
        "survey-kraje-starozytne",
      ]);

      expect(
        slugs(getSimilarQuizzes(QUIZZES, "filozoficzny", finished)),
      ).toEqual(["preferencje-muzyczne", "wyborczy-2023", "eurowyborczy-2024"]);
      expect(
        slugs(
          getSimilarQuizzes(QUIZZES.slice(0, 2), "wyborczy-2023", finished),
        ),
      ).toEqual(["mypolitics"]);
    });
  });

  describe("given no other quiz", () => {
    it("offers nothing", () => {
      expect(
        getSimilarQuizzes(QUIZZES.slice(0, 1), "mypolitics", NONE),
      ).toEqual([]);
    });
  });
});
