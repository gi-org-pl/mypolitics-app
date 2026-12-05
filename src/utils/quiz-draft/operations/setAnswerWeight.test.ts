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

import { setAnswerWeight } from "./setAnswerWeight";

describe("setAnswerWeight()", () => {
  describe("given a matched answer", () => {
    it("sets its weight key and every effect", () => {
      const answer = setAnswerWeight(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        4,
      ).questions[0].answers[0];

      expect(answer.config).toContainEqual({ key: "weight", value: 4 });
      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 4 },
      ]);
    });
  });

  describe("given an unmatched answer", () => {
    it("keeps the weight on the answer", () => {
      const answer = setAnswerWeight(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        3,
      ).questions[0].answers[1];

      expect(answer.config).toEqual([{ key: "weight", value: 3 }]);
    });
  });

  describe("given zero or a weight that is not a number", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(setAnswerWeight(base, QUESTION_ID, ANSWER_SCALE, 0)).toBe(base);
      expect(setAnswerWeight(base, QUESTION_ID, ANSWER_SCALE, Number.NaN)).toBe(
        base,
      );
    });
  });
});
