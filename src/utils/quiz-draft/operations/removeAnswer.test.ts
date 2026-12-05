import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeAnswer } from "./removeAnswer";

describe("removeAnswer()", () => {
  describe("given an answer", () => {
    it("removes it and renumbers the others", () => {
      const answers = removeAnswer(createTestDraft(), QUESTION_ID, ANSWER_SCALE)
        .questions[0].answers;

      expect(answers.map(({ id, position }) => [id, position])).toEqual([
        [ANSWER_CUSTOM, 0],
      ]);
    });
  });
});
