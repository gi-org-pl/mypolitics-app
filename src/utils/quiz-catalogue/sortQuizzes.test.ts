import { describe, expect, it } from "vitest";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { sortQuizzes } from "./sortQuizzes";

const quiz = (
  slug: string,
  facts: Partial<QuizCatalogueEntry>,
): QuizCatalogueEntry => ({
  slug,
  name: { id: "quiz" },
  category: "social",
  tags: [],
  questionCount: 10,
  colors: [],
  resultKinds: [],
  orientations: [],
  ...facts,
});

const QUIZZES = [
  quiz("d", { takers: 10, minutes: 5 }),
  quiz("b", {}),
  quiz("c", { takers: 500, minutes: 30, publishedAt: "2025-01-01" }),
  quiz("a", { takers: 10, minutes: 9, publishedAt: "2021-01-01" }),
];

const slugs = (quizzes: QuizCatalogueEntry[]) =>
  quizzes.map(({ slug }) => slug);

describe("sortQuizzes()", () => {
  describe("when sorted by popularity", () => {
    it("puts the most taken first, ties by slug and unknown last", () => {
      expect(slugs(sortQuizzes(QUIZZES, "popular"))).toEqual([
        "c",
        "a",
        "d",
        "b",
      ]);
    });
  });

  describe("when sorted by date", () => {
    it("puts the newest first and undated last by slug", () => {
      expect(slugs(sortQuizzes(QUIZZES, "newest"))).toEqual([
        "c",
        "a",
        "b",
        "d",
      ]);
    });
  });

  describe("when sorted by length", () => {
    it("puts the shortest first and those without a time last", () => {
      expect(slugs(sortQuizzes(QUIZZES, "shortest"))).toEqual([
        "d",
        "a",
        "c",
        "b",
      ]);
    });
  });

  describe("when the list is sorted", () => {
    it("leaves the list it was given as it was", () => {
      sortQuizzes(QUIZZES, "popular");

      expect(slugs(QUIZZES)).toEqual(["d", "b", "c", "a"]);
    });
  });
});
