import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";

import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "./quiz-project/groupAdminQuizzes";
import { toAdminQuizListing } from "./toAdminQuizListing";

// 21 fictional quizzes in review, the last one the newest.
const PROJECTS = groupAdminQuizzes(
  Array.from({ length: 21 }, (_, index) =>
    createAdminQuiz({
      id: `quiz-${index + 1}`,
      title: `Quiz ${index + 1}`,
      createdAt: new Date(Date.UTC(2026, 0, index + 1)).toISOString(),
    }),
  ),
);

const listTitles = (page: number) =>
  toAdminQuizListing(
    PROJECTS,
    { ...DEFAULT_ADMIN_QUIZ_FILTERS, page },
    "pl",
  ).rows.map(({ front }) => front.title);

describe("toAdminQuizListing", () => {
  describe("given more quizzes than one page holds", () => {
    it("lists the newest ones on the first page and the oldest on the last", () => {
      expect(listTitles(1)).toHaveLength(20);
      expect(listTitles(1)[0]).toBe("Quiz 21");
      expect(listTitles(2)).toEqual(["Quiz 1"]);
    });

    it("counts all of them", () => {
      const { resultCount, totalPages, counts } = toAdminQuizListing(
        PROJECTS,
        DEFAULT_ADMIN_QUIZ_FILTERS,
        "pl",
      );

      expect(resultCount).toBe(21);
      expect(totalPages).toBe(2);
      expect(counts.tabs["in-review"]).toBe(21);
    });
  });

  describe("given a page past the last one", () => {
    it("lists the last page", () => {
      expect(listTitles(9)).toEqual(["Quiz 1"]);
    });
  });

  describe("given nothing that meets the filters", () => {
    it("has one empty page", () => {
      expect(
        toAdminQuizListing(
          PROJECTS,
          { ...DEFAULT_ADMIN_QUIZ_FILTERS, query: "wybory" },
          "pl",
        ),
      ).toMatchObject({ rows: [], resultCount: 0, page: 1, totalPages: 1 });
    });
  });
});
