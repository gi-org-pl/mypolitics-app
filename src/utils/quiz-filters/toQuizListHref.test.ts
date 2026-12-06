import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { toQuizListHref } from "./toQuizListHref";

describe("toQuizListHref()", () => {
  describe("given nothing narrowed", () => {
    it("is the plain address of the list", () => {
      expect(toQuizListHref(DEFAULT_QUIZ_FILTERS)).toBe("/quizzes");
    });
  });

  describe("given a search", () => {
    it("carries it", () => {
      expect(toQuizListHref({ ...DEFAULT_QUIZ_FILTERS, query: "lata" })).toBe(
        "/quizzes?q=lata",
      );
    });
  });

  describe("given a search with space around it", () => {
    it("carries it without the space", () => {
      expect(
        toQuizListHref({ ...DEFAULT_QUIZ_FILTERS, query: " kompas " }),
      ).toBe("/quizzes?q=kompas");
    });
  });
});
