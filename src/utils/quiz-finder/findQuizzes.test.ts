import { describe, expect, it } from "vitest";
import {
  QUIZ_FINDER_QUESTIONS,
  QUIZ_FINDER_RESULT_LIMITS,
} from "@/constants/quiz-finder";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { findQuizzes } from "./findQuizzes";
import { getQuizFinderQuestions } from "./getQuizFinderQuestions";

const slugs = (quizzes: { slug: string }[]) => quizzes.map(({ slug }) => slug);

describe("findQuizzes()", () => {
  describe("given answers that some quizzes fit better", () => {
    it("lists the best fit first, then those that fit at least half as well", () => {
      const catalogue = [
        createCatalogueQuiz({
          slug: "fun",
          tags: ["entertainment"],
          minutes: 9,
          takers: 10,
        }),
        createCatalogueQuiz({
          slug: "past",
          tags: ["history"],
          minutes: 8,
          takers: 5,
        }),
        createCatalogueQuiz({
          slug: "long-past",
          tags: ["history"],
          minutes: 48,
          takers: 50,
        }),
        createCatalogueQuiz({
          slug: "politics",
          tags: ["politics"],
          minutes: 30,
          takers: 900,
        }),
        createCatalogueQuiz({
          slug: "other",
          tags: ["politics"],
          minutes: 40,
          takers: 800,
        }),
      ];

      expect(
        slugs(
          findQuizzes(catalogue, QUIZ_FINDER_QUESTIONS, [
            "history",
            "any",
            "short",
          ]),
        ),
      ).toEqual(["past", "long-past", "fun"]);
    });
  });

  describe("given quizzes that fit equally", () => {
    it("puts the featured ones first, then the most taken", () => {
      const catalogue = [
        createCatalogueQuiz({ slug: "a", takers: 100 }),
        createCatalogueQuiz({ slug: "b", takers: 900 }),
        createCatalogueQuiz({
          slug: "c",
          takers: 10,
          specialTags: ["featured"],
        }),
        createCatalogueQuiz({ slug: "d", takers: undefined }),
      ];

      expect(
        slugs(findQuizzes(catalogue, QUIZ_FINDER_QUESTIONS, ["politics"])),
      ).toEqual(["c", "b", "a", "d"]);
    });
  });

  describe("given answers that ask nothing", () => {
    it("lists the featured quizzes, then the most popular, as many as the list holds", () => {
      const found = findQuizzes(QUIZ_CATALOGUE, QUIZ_FINDER_QUESTIONS, [
        "any",
        "any",
        "any",
      ]);

      expect(found).toHaveLength(QUIZ_FINDER_RESULT_LIMITS.max);
      expect(slugs(found).slice(0, 3)).toEqual([
        "prezydencki2025",
        "test-polityczny-lat-90",
        "qt-2025",
      ]);
    });
  });

  describe("given the catalogue of the app", () => {
    const questions = getQuizFinderQuestions(
      QUIZ_FINDER_QUESTIONS,
      QUIZ_CATALOGUE,
    );
    const combinations = questions.reduce<string[][]>(
      (all, question) =>
        all.flatMap((answers) =>
          question.answers.map(({ id }) => [...answers, id]),
        ),
      [[]],
    );

    it("lists between three and six quizzes for every combination of answers, each once", () => {
      for (const answers of combinations) {
        const found = findQuizzes(QUIZ_CATALOGUE, questions, answers);

        expect(found.length).toBeGreaterThanOrEqual(
          QUIZ_FINDER_RESULT_LIMITS.min,
        );
        expect(found.length).toBeLessThanOrEqual(QUIZ_FINDER_RESULT_LIMITS.max);
        expect(new Set(slugs(found)).size).toBe(found.length);
      }
    });

    it.each([
      [["history", "party", "short"], "test-polityczny-lat-90"],
      [["elections", "candidate", "short"], "prezydencki2025"],
      [["entertainment", "any", "long"], "2137values"],
      [["politics", "identity", "medium"], "qt-2025"],
      [["world", "any", "any"], "polityka-usa-2022"],
    ])(
      "puts first, for %j, the quiz that meets every answer",
      (answers, slug) => {
        expect(slugs(findQuizzes(QUIZ_CATALOGUE, questions, answers))[0]).toBe(
          slug,
        );
      },
    );
  });
});
