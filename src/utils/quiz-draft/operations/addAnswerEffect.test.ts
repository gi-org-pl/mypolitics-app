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

import { addAnswerEffect } from "./addAnswerEffect";

describe("addAnswerEffect()", () => {
  describe("given an answer with its own weight", () => {
    it("adds an effect with that weight", () => {
      const base = createTestDraft();

      base.questions[0].answers[1].config = [{ key: "weight", value: 3 }];

      const answer = addAnswerEffect(
        base,
        QUESTION_ID,
        ANSWER_CUSTOM,
        ORIENTATION_B,
      ).questions[0].answers[1];

      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_B, weight: 3 },
      ]);
    });
  });

  describe("given an orientation the answer already feeds", () => {
    it("adds no duplicate", () => {
      const answer = addAnswerEffect(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        ORIENTATION_A,
      ).questions[0].answers[0];

      expect(answer.effects).toHaveLength(1);
    });
  });

  describe("given an orientation the draft does not have", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(addAnswerEffect(base, QUESTION_ID, ANSWER_SCALE, "x")).toBe(base);
    });
  });
});
