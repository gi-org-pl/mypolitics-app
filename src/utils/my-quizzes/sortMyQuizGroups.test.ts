import { describe, expect, it } from "vitest";

import { createMyQuiz } from "./myQuizzes.fixtures";
import { sortMyQuizGroups } from "./sortMyQuizGroups";

const GROUPS = [
  {
    front: createMyQuiz({ id: "b2", title: "B", status: "draft" }),
    earlier: [createMyQuiz({ id: "b1", title: "0", status: "returned" })],
  },
  {
    front: createMyQuiz({ id: "a1", title: "A", status: "in-review" }),
    earlier: [],
  },
];

describe("sortMyQuizGroups()", () => {
  describe("given quizzes with earlier versions", () => {
    it.each([
      ["title", ["a1", "b2"]],
      ["status", ["b2", "a1"]],
    ] as const)(
      "orders them by the %s of their newest versions, each with its earlier ones",
      (sort, expected) => {
        const sorted = sortMyQuizGroups(GROUPS, sort);

        expect(sorted.map(({ front }) => front.id)).toEqual(expected);
        expect(sorted).toEqual(expect.arrayContaining(GROUPS));
      },
    );
  });
});
