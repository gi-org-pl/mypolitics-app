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

import { updateAnswer } from "./updateAnswer";

describe("updateAnswer()", () => {
  describe("given an answer of a question", () => {
    it("changes that answer only", () => {
      const draft = updateAnswer(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        (answer) => ({
          ...answer,
          effects: [{ orientationId: ORIENTATION_B, weight: 1 }],
        }),
      );

      expect(draft.questions[0].answers[1].effects).toHaveLength(1);
      expect(draft.questions[0].answers[0]).toEqual(
        createTestDraft().questions[0].answers[0],
      );
    });
  });
});
