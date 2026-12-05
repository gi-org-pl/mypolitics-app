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

import { setAnswerStep } from "./setAnswerStep";

describe("setAnswerStep()", () => {
  describe("given a step of the scale", () => {
    it("puts the answer on it", () => {
      const answer = setAnswerStep(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        "disagree",
      ).questions[0].answers[1];

      expect(answer.config).toEqual([{ key: "step", value: "disagree" }]);
    });
  });

  describe("given null", () => {
    it("makes the answer custom and keeps its weight", () => {
      const answer = setAnswerStep(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        null,
      ).questions[0].answers[0];

      expect(answer.config).toEqual([{ key: "weight", value: 2 }]);
    });
  });

  describe("given a step the scale does not have", () => {
    it("returns the draft unchanged - there is no neutral step", () => {
      const base = createTestDraft();

      expect(setAnswerStep(base, QUESTION_ID, ANSWER_CUSTOM, "neutral")).toBe(
        base,
      );
    });
  });
});
