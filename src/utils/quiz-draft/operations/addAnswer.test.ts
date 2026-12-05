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

import { addAnswer } from "./addAnswer";

const NEW_ID = "00000000-0000-4000-8000-0000000000cc";

describe("addAnswer()", () => {
  describe("given a question", () => {
    it("adds the answer at the bottom", () => {
      const draft = addAnswer(createTestDraft(), QUESTION_ID, {
        id: NEW_ID,
        effects: [],
        config: [],
        copies: [],
      });

      expect(
        draft.questions[0].answers.map(({ id, position }) => [id, position]),
      ).toEqual([
        [ANSWER_SCALE, 0],
        [ANSWER_CUSTOM, 1],
        [NEW_ID, 2],
      ]);
    });
  });
});
