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

import { duplicateQuestion } from "./duplicateQuestion";

describe("duplicateQuestion()", () => {
  describe("given a question", () => {
    it("inserts a copy right after it with new ids and the same effects", () => {
      let next = 0;
      const createId = () =>
        `00000000-0000-4000-8000-00000000090${(next += 1)}`;
      const draft = duplicateQuestion(createTestDraft(), QUESTION_ID, createId);
      const [original, copy] = draft.questions;

      expect(copy.id).toBe("00000000-0000-4000-8000-000000000901");
      expect(copy.answers.map(({ id }) => id)).toEqual([
        "00000000-0000-4000-8000-000000000902",
        "00000000-0000-4000-8000-000000000903",
      ]);
      expect(copy.answers[0].effects).toEqual(original.answers[0].effects);
      expect(copy.position).toBe(1);
    });
  });

  describe("given an unknown question", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(duplicateQuestion(base, "x")).toBe(base);
    });
  });
});
