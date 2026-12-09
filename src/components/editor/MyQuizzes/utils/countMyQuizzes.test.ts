import { describe, expect, it } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { countMyQuizzes } from "./countMyQuizzes";

describe("countMyQuizzes()", () => {
  describe("given quizzes in every status", () => {
    it("counts each group, published ones together", () => {
      expect(
        countMyQuizzes([
          createMyQuiz({ status: "returned" }),
          createMyQuiz({ status: "draft" }),
          createMyQuiz({ status: "draft" }),
          createMyQuiz({ status: "in-review" }),
          createMyQuiz({ status: "published" }),
          createMyQuiz({ status: "unlisted" }),
          createMyQuiz({ status: "rejected" }),
          createMyQuiz({ status: "removed" }),
          createMyQuiz({ status: "replaced" }),
        ]),
      ).toEqual({
        all: 9,
        returned: 1,
        draft: 2,
        "in-review": 1,
        published: 2,
        rejected: 1,
        removed: 1,
        replaced: 1,
      });
    });
  });

  describe("given no quiz", () => {
    it("counts nothing", () => {
      expect(countMyQuizzes([]).all).toBe(0);
    });
  });
});
