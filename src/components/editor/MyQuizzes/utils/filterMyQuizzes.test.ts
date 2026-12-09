import { describe, expect, it } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { filterMyQuizzes } from "./filterMyQuizzes";

const QUIZZES = [
  createMyQuiz({ id: "r", status: "returned" }),
  createMyQuiz({ id: "p", status: "published" }),
  createMyQuiz({ id: "u", status: "unlisted" }),
  createMyQuiz({ id: "o", status: "replaced" }),
];

describe("filterMyQuizzes()", () => {
  describe("given everything", () => {
    it("lets every quiz through as a new list", () => {
      const all = filterMyQuizzes(QUIZZES, "all");

      expect(all).toEqual(QUIZZES);
      expect(all).not.toBe(QUIZZES);
    });
  });

  describe("given the older versions", () => {
    it("lets only the replaced versions through, apart from the published ones", () => {
      expect(filterMyQuizzes(QUIZZES, "replaced").map(({ id }) => id)).toEqual([
        "o",
      ]);
      expect(filterMyQuizzes(QUIZZES, "published").map(({ id }) => id)).toEqual(
        ["p", "u"],
      );
    });
  });

  describe("given the approved group", () => {
    it("lets listed and unlisted quizzes through", () => {
      expect(filterMyQuizzes(QUIZZES, "published").map(({ id }) => id)).toEqual(
        ["p", "u"],
      );
    });
  });

  describe("given one status", () => {
    it("lets only its quizzes through", () => {
      expect(filterMyQuizzes(QUIZZES, "returned").map(({ id }) => id)).toEqual([
        "r",
      ]);
    });
  });
});
