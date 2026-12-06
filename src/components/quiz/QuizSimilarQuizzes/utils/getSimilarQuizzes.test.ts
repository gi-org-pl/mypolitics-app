import { describe, expect, it } from "vitest";

import type { HomeQuiz } from "@/types/home";

import { getSimilarQuizzes } from "./getSimilarQuizzes";

const quiz = (
  id: string,
  categories: HomeQuiz["categories"] = [],
): HomeQuiz => ({
  id,
  name: { id },
  categories,
  tags: [],
});

const QUIZZES = [
  quiz("mypolitics"),
  quiz("wyborczy-2023", ["electoral"]),
  quiz("eurowyborczy-2024", ["electoral"]),
  quiz("filozoficzny", ["social"]),
  quiz("preferencje-muzyczne", ["social"]),
  quiz("kraje-starozytne", ["social"]),
  quiz("orientacja-seksualna", ["social"]),
];
const ALL = () => true;

describe("getSimilarQuizzes()", () => {
  describe("given a quiz of a category", () => {
    it("offers the others of its category first, then the rest, three at most", () => {
      expect(
        getSimilarQuizzes(QUIZZES, "filozoficzny", ALL).map(({ id }) => id),
      ).toEqual([
        "preferencje-muzyczne",
        "kraje-starozytne",
        "orientacja-seksualna",
      ]);
      expect(
        getSimilarQuizzes(QUIZZES, "wyborczy-2023", ALL).map(({ id }) => id),
      ).toEqual(["eurowyborczy-2024", "mypolitics", "filozoficzny"]);
    });
  });

  describe("given the identity quiz", () => {
    it("never offers the quiz itself, whatever the letter case", () => {
      expect(
        getSimilarQuizzes(QUIZZES, "MyPolitics", ALL).map(({ id }) => id),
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
        getSimilarQuizzes(QUIZZES, "filozoficzny", (id) => listed.has(id)).map(
          ({ id }) => id,
        ),
      ).toEqual(["kraje-starozytne", "mypolitics"]);
    });

    it("offers nothing when no other quiz may be linked to", () => {
      expect(getSimilarQuizzes(QUIZZES, "mypolitics", () => false)).toEqual([]);
    });
  });

  describe("given a slug the home page does not list", () => {
    it("offers the listed quizzes in the home page's order", () => {
      expect(
        getSimilarQuizzes(QUIZZES, "prezydencki2025", ALL).map(({ id }) => id),
      ).toEqual(["mypolitics", "wyborczy-2023", "eurowyborczy-2024"]);
    });
  });
});
