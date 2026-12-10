import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { isQuizListNarrowed } from "./isQuizListNarrowed";

describe("isQuizListNarrowed()", () => {
  describe("given the defaults, another order or a blank search", () => {
    it("is not narrowed", () => {
      expect(isQuizListNarrowed(DEFAULT_QUIZ_FILTERS)).toBe(false);
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, sort: "newest" }),
      ).toBe(false);
      expect(isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, query: "  " })).toBe(
        false,
      );
    });
  });

  describe("given a search, a category or a chosen option", () => {
    it("is narrowed", () => {
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, query: "lata" }),
      ).toBe(true);
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, category: "social" }),
      ).toBe(true);
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, resultKinds: ["party"] }),
      ).toBe(true);
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, tags: ["history"] }),
      ).toBe(true);
      expect(
        isQuizListNarrowed({ ...DEFAULT_QUIZ_FILTERS, lengths: ["long"] }),
      ).toBe(true);
    });
  });
});
