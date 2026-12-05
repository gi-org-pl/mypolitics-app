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

import { updateQuestion } from "./updateQuestion";

describe("updateQuestion()", () => {
  describe("given a question of the draft", () => {
    it("changes that question only", () => {
      const draft = updateQuestion(
        createTestDraft(),
        QUESTION_ID,
        (question) => ({
          ...question,
          categoryId: null,
        }),
      );

      expect(draft.questions[0].categoryId).toBeNull();
    });
  });

  describe("given an unknown question", () => {
    it("changes nothing", () => {
      expect(
        updateQuestion(createTestDraft(), "x", () => {
          throw new Error("not called");
        }),
      ).toEqual(createTestDraft());
    });
  });
});
