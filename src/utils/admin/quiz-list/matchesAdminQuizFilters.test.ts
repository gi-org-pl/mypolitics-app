import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters } from "@/types/admin-quizzes";

import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { matchesAdminQuizFilters } from "./matchesAdminQuizFilters";

const QUIZ = createAdminQuiz({
  title: "Łódź po nowemu",
  slugs: ["miasto", "lodz"],
  topics: ["politics", "history"],
  specialTags: ["listing"],
});

const matches = (change: Partial<AdminQuizFilters>) =>
  matchesAdminQuizFilters(QUIZ, { ...DEFAULT_ADMIN_QUIZ_FILTERS, ...change });

describe("matchesAdminQuizFilters()", () => {
  describe("given what the quiz has", () => {
    it.each<Partial<AdminQuizFilters>>([
      {},
      { tab: "all" },
      { query: "lodz po" },
      { query: "MIASTO" },
      { topics: ["world", "history"] },
      { specialTags: ["listing"], types: ["COMMUNITY"] },
    ])("lets it through (%o)", (change) => {
      expect(matches(change)).toBe(true);
    });
  });

  describe("given a new version", () => {
    it("is found by the address it takes over", () => {
      const quiz = createAdminQuiz({ slugs: [], takenOverSlugs: ["miasto"] });

      expect(
        matchesAdminQuizFilters(quiz, {
          ...DEFAULT_ADMIN_QUIZ_FILTERS,
          query: "miasto",
        }),
      ).toBe(true);
    });
  });

  describe("given one group it does not meet", () => {
    it.each<Partial<AdminQuizFilters>>([
      { tab: "approved" },
      { query: "gmina" },
      { topics: ["world"] },
      { topics: ["politics"], specialTags: ["hero"] },
      { types: ["OFFICIAL"] },
      { gaps: ["address"] },
    ])("leaves it out (%o)", (change) => {
      expect(matches(change)).toBe(false);
    });
  });
});
