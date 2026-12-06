import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setListOrder } from "./setListOrder";

const SECOND = "00000000-0000-4000-8000-0000000000f2";
const THIRD = "00000000-0000-4000-8000-0000000000f3";

const createDraft = (): QuizDraft => {
  const draft = createTestDraft();
  const [axis] = draft.axes;

  return {
    ...draft,
    axes: [
      axis,
      { ...axis, id: SECOND, position: 1 },
      { ...axis, id: THIRD, position: 2 },
    ],
  };
};

const order = (draft: QuizDraft) =>
  draft.axes.map(({ id, position }) => [id, position]);

describe("setListOrder()", () => {
  describe("given the list's ids in a new order", () => {
    it("puts the list in that order and numbers it again", () => {
      expect(
        order(setListOrder(createDraft(), "axes", [SECOND, AXIS_ID, THIRD])),
      ).toEqual([
        [SECOND, 0],
        [AXIS_ID, 1],
        [THIRD, 2],
      ]);
    });
  });

  describe("given unknown ids and ids left out", () => {
    it("skips the unknown ones and keeps the rest after", () => {
      expect(order(setListOrder(createDraft(), "axes", ["x", THIRD]))).toEqual([
        [THIRD, 0],
        [AXIS_ID, 1],
        [SECOND, 2],
      ]);
    });
  });
});
