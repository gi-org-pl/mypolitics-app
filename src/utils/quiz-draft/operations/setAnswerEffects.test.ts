import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setAnswerEffects } from "./setAnswerEffects";

describe("setAnswerEffects()", () => {
  describe("given an answer that keeps one orientation and gains another", () => {
    it("keeps the weight of the kept effect and gives the new one the answer's weight, in the given order", () => {
      const answer = setAnswerEffects(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        [ORIENTATION_B, ORIENTATION_A],
      ).questions[0].answers[0];

      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_B, weight: 2 },
        { orientationId: ORIENTATION_A, weight: 2 },
      ]);
    });

    it("keeps the weight an effect has of its own", () => {
      const base = createTestDraft();

      base.questions[0].answers[0].effects = [
        { orientationId: ORIENTATION_A, weight: 5 },
      ];

      const answer = setAnswerEffects(base, QUESTION_ID, ANSWER_SCALE, [
        ORIENTATION_A,
      ]).questions[0].answers[0];

      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 5 },
      ]);
    });
  });

  describe("given a custom answer", () => {
    it("starts a new effect with the custom answer's weight", () => {
      const answer = setAnswerEffects(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        [ORIENTATION_A],
      ).questions[0].answers[1];

      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 1 },
      ]);
    });
  });

  describe("given an empty list", () => {
    it("removes every effect", () => {
      const answer = setAnswerEffects(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_SCALE,
        [],
      ).questions[0].answers[0];

      expect(answer.effects).toEqual([]);
    });
  });

  describe("given an unknown id and a repeated id", () => {
    it("skips the unknown one and takes the repeated one once", () => {
      const answer = setAnswerEffects(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        ["unknown", ORIENTATION_B, ORIENTATION_B],
      ).questions[0].answers[1];

      expect(answer.effects).toEqual([
        { orientationId: ORIENTATION_B, weight: 1 },
      ]);
    });
  });

  describe("given an unknown answer", () => {
    it("changes nothing", () => {
      const draft = createTestDraft();

      expect(
        setAnswerEffects(draft, QUESTION_ID, "gone", [ORIENTATION_A]),
      ).toEqual(draft);
    });
  });
});
