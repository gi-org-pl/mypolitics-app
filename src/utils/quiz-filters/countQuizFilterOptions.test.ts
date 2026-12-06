import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { countQuizFilterOptions } from "./countQuizFilterOptions";

const translate = (message: MessageDescriptor) => message.message ?? "";

const QUIZZES = [
  createCatalogueQuiz({
    slug: "a",
    resultKinds: ["identity", "party"],
    minutes: 15,
  }),
  createCatalogueQuiz({ slug: "b", resultKinds: ["party"], minutes: 9 }),
  createCatalogueQuiz({
    slug: "c",
    name: "Filozoficzny",
    resultKinds: ["ideology"],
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
        lengths: { short: 1, medium: 1, long: 0 },
      });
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
