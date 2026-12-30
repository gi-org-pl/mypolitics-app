import { describe, expect, it } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";

import { countActiveQuizFilters } from "./countActiveQuizFilters";

describe("countActiveQuizFilters()", () => {
  describe("given nothing chosen", () => {
    it("is 0", () => {
      expect(countActiveQuizFilters(DEFAULT_QUIZ_FILTERS)).toBe(0);
    });
  });

  describe("given result kinds, topics and lengths, a search and an order", () => {
    it("counts the result kinds and the lengths only", () => {
      expect(
        countActiveQuizFilters({
          query: "lata",
          resultKinds: ["identity", "party"],
          tags: ["history"],
          lengths: ["long"],
          sort: "newest",
        }),
      ).toBe(3);
    });
  });
});
