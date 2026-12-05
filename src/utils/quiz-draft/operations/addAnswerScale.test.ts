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

import { addAnswerScale } from "./addAnswerScale";

const TEXTS = {
  agree_strongly: "Zdecydowanie się zgadzam",
  agree: "Zgadzam się",
  disagree: "Nie zgadzam się",
  disagree_strongly: "Zdecydowanie się nie zgadzam",
};

describe("addAnswerScale()", () => {
  describe("given a question with one step already", () => {
    it("adds the three missing steps with their texts and default weights", () => {
      let next = 0;
      const createId = () =>
        `00000000-0000-4000-8000-00000000080${(next += 1)}`;
      const answers = addAnswerScale(
        createTestDraft(),
        QUESTION_ID,
        TEXTS,
        "pl",
        createId,
      ).questions[0].answers;

      expect(answers).toHaveLength(5);
      expect(
        answers.slice(2).map(({ config, copies }) => [config, copies[0].value]),
      ).toEqual([
        [
          [
            { key: "step", value: "agree" },
            { key: "weight", value: 1 },
          ],
          "Zgadzam się",
        ],
        [
          [
            { key: "step", value: "disagree" },
            { key: "weight", value: 1 },
          ],
          "Nie zgadzam się",
        ],
        [
          [
            { key: "step", value: "disagree_strongly" },
            { key: "weight", value: 2 },
          ],
          "Zdecydowanie się nie zgadzam",
        ],
      ]);
    });
  });

  describe("given a missing text for a step", () => {
    it("adds the step with an empty text", () => {
      const answers = addAnswerScale(createTestDraft(), QUESTION_ID, {}, "pl")
        .questions[0].answers;

      expect(answers[2].copies[0].value).toBe("");
    });
  });

  describe("given an unknown question", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(addAnswerScale(base, "x", TEXTS, "pl")).toBe(base);
    });
  });
});
