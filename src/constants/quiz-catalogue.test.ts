import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "./quiz-catalogue";
import { QUIZ_CATALOGUE_DATA } from "./quiz-catalogue-data";
import { QUIZ_TAGS } from "./quiz-tags";

const findQuiz = (slug: string) =>
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug);

describe("QUIZ_CATALOGUE", () => {
  describe("given every quiz of the catalogue", () => {
    it("lists each quiz once", () => {
      const slugs = QUIZ_CATALOGUE.map(({ slug }) => slug);

      expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("lists exactly the quizzes read from their data", () => {
      expect(QUIZ_CATALOGUE.map(({ slug }) => slug).sort()).toEqual(
        Object.keys(QUIZ_CATALOGUE_DATA).sort(),
      );
    });
  });

  describe("given the tags of the quizzes", () => {
    it("gives every quiz at least one tag of the dictionary, once each", () => {
      for (const quiz of QUIZ_CATALOGUE) {
        expect(quiz.tags.length).toBeGreaterThan(0);
        expect(new Set(quiz.tags).size).toBe(quiz.tags.length);
        for (const tag of quiz.tags) expect(QUIZ_TAGS).toHaveProperty([tag]);
      }
    });
  });

  describe("given the presidential quiz", () => {
    it("tells about candidates and draws its candidates", () => {
      const quiz = findQuiz("prezydencki2025");

      expect(quiz?.resultKinds).toEqual(["candidate"]);
      expect(quiz?.orientations[0]?.name).toBe("Maciej Maciak");
    });
  });

  describe("given a quiz that is not in the API", () => {
    it("takes the takers the app knows for it and its own data", () => {
      const quiz = findQuiz("polskie-lata-90");

      expect(quiz?.takers).toBe(25_000);
      expect(quiz?.questionCount).toBe(75);
    });
  });
});
