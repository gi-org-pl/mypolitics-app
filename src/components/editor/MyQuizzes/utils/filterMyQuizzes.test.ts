import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { filterMyQuizzes } from "./filterMyQuizzes";

const createGroup = (front: MyQuiz, ...earlier: MyQuiz[]) => ({
  front,
  earlier,
});

const QUIZZES = [
  createGroup(createMyQuiz({ id: "r", status: "returned" })),
  createGroup(createMyQuiz({ id: "p", status: "published" })),
  createGroup(createMyQuiz({ id: "u", status: "unlisted" })),
  createGroup(createMyQuiz({ id: "o", status: "replaced" })),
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
      expect(
        filterMyQuizzes(QUIZZES, "replaced").map(({ front }) => front.id),
      ).toEqual(["o"]);
      expect(
        filterMyQuizzes(QUIZZES, "published").map(({ front }) => front.id),
      ).toEqual(["p", "u"]);
    });
  });

  describe("given the approved group", () => {
    it("lets listed and unlisted quizzes through", () => {
      expect(
        filterMyQuizzes(QUIZZES, "published").map(({ front }) => front.id),
      ).toEqual(["p", "u"]);
    });
  });

  describe("given a quiz whose earlier version is in the filter", () => {
    it("lets the quiz through with all its versions", () => {
      const group = createGroup(
        createMyQuiz({ id: "n", status: "draft" }),
        createMyQuiz({ id: "l", status: "published" }),
      );

      expect(filterMyQuizzes([...QUIZZES, group], "published")).toContain(
        group,
      );
    });
  });

  describe("given one status", () => {
    it("lets only its quizzes through", () => {
      expect(
        filterMyQuizzes(QUIZZES, "returned").map(({ front }) => front.id),
      ).toEqual(["r"]);
    });
  });
});
