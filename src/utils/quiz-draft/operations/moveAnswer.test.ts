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

import { moveAnswer } from "./moveAnswer";

describe("moveAnswer()", () => {
  describe("given an answer and a new index", () => {
    it("moves it and renumbers", () => {
      const answers = moveAnswer(
        createTestDraft(),
        QUESTION_ID,
        ANSWER_CUSTOM,
        0,
      ).questions[0].answers;

      expect(answers.map(({ id, position }) => [id, position])).toEqual([
        [ANSWER_CUSTOM, 0],
        [ANSWER_SCALE, 1],
      ]);
    });
  });

  describe("given an unknown answer", () => {
    it("changes nothing", () => {
      expect(moveAnswer(createTestDraft(), QUESTION_ID, "x", 0)).toEqual(
        createTestDraft(),
      );
    });
  });
});
