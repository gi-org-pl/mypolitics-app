import { describe, expect, it } from "vitest";

import {
  DEFAULT_ADMIN_QUIZ_FILTERS,
  NO_ADMIN_QUIZ_FILTERS,
} from "@/constants/admin-quizzes";

import { countActiveAdminQuizFilters } from "./countActiveAdminQuizFilters";

describe("countActiveAdminQuizFilters()", () => {
  describe("given options chosen in several menus", () => {
    it("counts each", () => {
      expect(
        countActiveAdminQuizFilters({
          ...DEFAULT_ADMIN_QUIZ_FILTERS,
          topics: ["politics", "history"],
          gaps: ["address"],
        }),
      ).toBe(3);
      expect(countActiveAdminQuizFilters(NO_ADMIN_QUIZ_FILTERS)).toBe(0);
    });
  });
});
