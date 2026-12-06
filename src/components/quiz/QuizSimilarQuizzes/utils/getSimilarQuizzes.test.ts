import { describe, expect, it } from "vitest";

import type { QuizCategory } from "@/types/home";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { getSimilarQuizzes } from "./getSimilarQuizzes";

const quiz = (slug: string, category: QuizCategory) =>
  createCatalogueQuiz({ slug, category });

const QUIZZES = [
  quiz("mypolitics", "social"),
  quiz("wyborczy-2023", "electoral"),
  quiz("eurowyborczy-2024", "electoral"),
  quiz("filozoficzny", "social"),
  quiz("preferencje-muzyczne", "social"),
  quiz("kraje-starozytne", "social"),
];
const ALL = () => true;
const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("getSimilarQuizzes()", () => {
  describe("given a quiz of a category", () => {
    it("offers the others of its category first, then the rest, three at most", () => {
      expect(slugs(getSimilarQuizzes(QUIZZES, "filozoficzny", ALL))).toEqual([
        "mypolitics",
        "preferencje-muzyczne",
        "kraje-starozytne",
      ]);
      expect(slugs(getSimilarQuizzes(QUIZZES, "wyborczy-2023", ALL))).toEqual([
        "eurowyborczy-2024",
        "mypolitics",
        "filozoficzny",
      ]);
    });
  });

  describe("given the identity quiz", () => {
    it("never offers the quiz itself, whatever the letter case", () => {
      expect(
        slugs(getSimilarQuizzes(QUIZZES, "MyPolitics", ALL)),
      ).not.toContain("mypolitics");
    });
  });

  describe("given quizzes the app may not link to", () => {
    it("leaves them out", () => {
      const listed = new Set([
        "mypolitics",
        "kraje-starozytne",
        "filozoficzny",
      ]);

      expect(
        slugs(
          getSimilarQuizzes(QUIZZES, "filozoficzny", (slug) =>
            listed.has(slug),
          ),
        ),
      ).toEqual(["mypolitics", "kraje-starozytne"]);
    });

    it("offers nothing when no other quiz may be linked to", () => {
      expect(getSimilarQuizzes(QUIZZES, "mypolitics", () => false)).toEqual([]);
    });
  });

  describe("given a slug the catalogue does not list", () => {
    it("offers the listed quizzes in the order of the list", () => {
      expect(slugs(getSimilarQuizzes(QUIZZES, "prezydencki2025", ALL))).toEqual(
        ["mypolitics", "wyborczy-2023", "eurowyborczy-2024"],
      );
    });
  });
});
