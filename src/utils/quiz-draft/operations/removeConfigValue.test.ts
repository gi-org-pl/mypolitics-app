import { describe, expect, it } from "vitest";

import {
  ANSWER_SCALE,
  createTestDraft,
  ORIENTATION_A,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeConfigValue } from "./removeConfigValue";

describe("removeConfigValue()", () => {
  describe("given a stored setting", () => {
    it("removes it", () => {
      const draft = removeConfigValue(
        createTestDraft(),
        { entity: "orientation", id: ORIENTATION_A },
        "color",
      );

      expect(draft.orientations[0].config).toEqual([]);
    });
  });
  describe("given an answer's own weight", () => {
    it("gives its effects the weight its step has without it", () => {
      const draft = removeConfigValue(
        createTestDraft(),
        { entity: "answer", questionId: QUESTION_ID, id: ANSWER_SCALE },
        "weight",
      );

      expect(draft.questions[0].answers[0].effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 2 },
      ]);
    });
  });
});
