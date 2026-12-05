import { describe, expect, it } from "vitest";

import {
  ANSWER_SCALE,
  createTestDraft,
  ORIENTATION_A,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeAnswerEffect } from "./removeAnswerEffect";

describe("removeAnswerEffect()", () => {
  describe("given a matched orientation", () => {
    it("removes the effect and keeps the answer's weight", () => {
      const answer = removeAnswerEffect(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        ORIENTATION_A,
      ).questions[0].answers[0];

      expect(answer.effects).toEqual([]);
      expect(answer.config).toContainEqual({ key: "weight", value: 2 });
    });
  });
});
