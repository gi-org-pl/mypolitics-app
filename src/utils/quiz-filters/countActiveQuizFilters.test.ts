import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { countActiveQuizFilters } from "./countActiveQuizFilters";

describe("countActiveQuizFilters()", () => {
  describe("given nothing chosen", () => {
    it("is 0", () => {
      expect(countActiveQuizFilters(DEFAULT_QUIZ_FILTERS)).toBe(0);
    });
  });

  describe("given result kinds and lengths, a search, a tab and an order", () => {
    it("counts the result kinds and the lengths only", () => {
      expect(
        countActiveQuizFilters({
          query: "lata",
          category: "social",
          resultKinds: ["identity", "party"],
          lengths: ["long"],
          sort: "newest",
        }),
      ).toBe(3);
    });
  });
});
