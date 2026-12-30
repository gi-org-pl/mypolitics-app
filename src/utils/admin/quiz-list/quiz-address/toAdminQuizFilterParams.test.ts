import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters } from "@/types/admin-quizzes";

import { readAdminQuizFilters } from "./readAdminQuizFilters";
import { toAdminQuizFilterParams } from "./toAdminQuizFilterParams";

describe("toAdminQuizFilterParams()", () => {
  describe("given the default filters", () => {
    it("is empty", () => {
      expect(toAdminQuizFilterParams(DEFAULT_ADMIN_QUIZ_FILTERS).size).toBe(0);
    });
  });

  describe("given every filter", () => {
    it("holds them in English, so reading it gives them back", () => {
      const filters: AdminQuizFilters = {
        tab: "all",
        query: "gmina",
        topics: ["politics", "history"],
        specialTags: ["listing"],
        types: ["COMMUNITY"],
        gaps: ["address"],
        sort: "title-desc",
        page: 2,
      };
      const params = toAdminQuizFilterParams(filters);

      expect(Object.fromEntries(params)).toEqual({
        status: "all",
        q: "gmina",
        topic: "politics,history",
        mark: "listing",
        type: "community",
        missing: "address",
        sort: "title-desc",
        page: "2",
      });
      expect(readAdminQuizFilters(params)).toEqual(filters);
    });
  });
});
