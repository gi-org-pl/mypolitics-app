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

import { moveQuestionToCategory } from "./moveQuestionToCategory";

describe("moveQuestionToCategory()", () => {
  describe("given null", () => {
    it("leaves the question uncategorised", () => {
      expect(
        moveQuestionToCategory(createTestDraft(), QUESTION_ID, null)
          .questions[0].categoryId,
      ).toBeNull();
    });
  });

  describe("given a category of the draft", () => {
    it("puts the question in it", () => {
      const base = moveQuestionToCategory(createTestDraft(), QUESTION_ID, null);

      expect(
        moveQuestionToCategory(base, QUESTION_ID, CATEGORY_ID).questions[0]
          .categoryId,
      ).toBe(CATEGORY_ID);
    });
  });

  describe("given a category the draft does not have", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(moveQuestionToCategory(base, QUESTION_ID, "x")).toBe(base);
    });
  });
});
