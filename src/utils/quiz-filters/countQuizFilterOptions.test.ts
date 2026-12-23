import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import type { QuizText } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { countQuizFilterOptions } from "./countQuizFilterOptions";

const translate = (text: QuizText) =>
  typeof text === "string" ? text : (text.message ?? "");

const QUIZZES = [
  createCatalogueQuiz({
    slug: "a",
    resultKinds: ["identity", "party"],
    tags: ["politics", "world"],
    minutes: 15,
  }),
  createCatalogueQuiz({
    slug: "b",
    resultKinds: ["party"],
    tags: ["elections"],
    minutes: 9,
  }),
  createCatalogueQuiz({
    slug: "c",
    name: "Filozoficzny",
    resultKinds: ["ideology"],
    tags: ["entertainment"],
    minutes: 30,
  }),
];

describe("countQuizFilterOptions()", () => {
  describe("given nothing narrowed", () => {
    it("counts the quizzes of each option", () => {
      expect(
        countQuizFilterOptions(QUIZZES, DEFAULT_QUIZ_FILTERS, translate),
      ).toEqual({
        resultKinds: { identity: 1, ideology: 1, party: 2, candidate: 0 },
        tags: { elections: 1, politics: 1, world: 1, entertainment: 1 },
        lengths: { short: 1, medium: 1, long: 1 },
      });
    });
  });

  describe("given a chosen option of one group", () => {
    it("does not narrow the other options of that group, only the other group", () => {
      expect(
        countQuizFilterOptions(
          QUIZZES,
          { ...DEFAULT_QUIZ_FILTERS, resultKinds: ["party"] },
          translate,
        ),
      ).toEqual({
        resultKinds: { identity: 1, ideology: 1, party: 2, candidate: 0 },
        tags: { elections: 1, politics: 1, world: 1, entertainment: 0 },
        lengths: { short: 1, medium: 1, long: 0 },
      });
    });
  });

  describe("given a chosen tag", () => {
    it("does not narrow the other tags, and counts no tag the list lacks", () => {
      const { tags } = countQuizFilterOptions(
        QUIZZES,
        { ...DEFAULT_QUIZ_FILTERS, tags: ["elections"] },
        translate,
      );

      expect(tags).toEqual({
        elections: 1,
        politics: 1,
        world: 1,
        entertainment: 1,
      });
      expect(tags).not.toHaveProperty("history");
    });
  });

  describe("given a search", () => {
    it("counts only the quizzes that match it", () => {
      expect(
        countQuizFilterOptions(
          QUIZZES,
          { ...DEFAULT_QUIZ_FILTERS, query: "filo" },
          translate,
        ).resultKinds,
      ).toEqual({ identity: 0, ideology: 1, party: 0, candidate: 0 });
    });
  });
});
