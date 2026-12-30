import { describe, expect, it } from "vitest";

import type { MyQuizStatus } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { countMyQuizzes } from "./countMyQuizzes";

const createGroup = (front: MyQuizStatus, ...earlier: MyQuizStatus[]) => ({
  front: createMyQuiz({ status: front }),
  earlier: earlier.map((status) => createMyQuiz({ status })),
});

describe("countMyQuizzes()", () => {
  describe("given quizzes in every status", () => {
    it("counts each group, published ones together", () => {
      expect(
        countMyQuizzes([
          createGroup("returned"),
          createGroup("draft"),
          createGroup("draft"),
          createGroup("in-review"),
          createGroup("published"),
          createGroup("unlisted"),
          createGroup("rejected"),
          createGroup("removed"),
          createGroup("replaced"),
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

  describe("given a quiz with earlier versions", () => {
    it("counts it once, and once in each filter one of its versions is in", () => {
      expect(
        countMyQuizzes([
          createGroup("draft", "published", "replaced", "replaced"),
        ]),
      ).toMatchObject({ all: 1, draft: 1, published: 1, replaced: 1 });
    });
  });

  describe("given no quiz", () => {
    it("counts nothing", () => {
      expect(countMyQuizzes([]).all).toBe(0);
    });
  });
});
