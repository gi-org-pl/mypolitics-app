import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toAnswerListItems } from "./toAnswerListItems";

describe("toAnswerListItems()", () => {
  describe("given a question with a scale answer and a custom one", () => {
    it("lists them in order with their text, step and weight", () => {
      const [question] = createTestDraft().questions;

      expect(toAnswerListItems(question, "pl")).toEqual([
        {
          id: ANSWER_SCALE,
          text: "Zdecydowanie się zgadzam",
          step: "agree_strongly",
          weight: 2,
        },
        { id: ANSWER_CUSTOM, text: "To zależy", step: null, weight: 1 },
      ]);
    });
  });

  describe("given an answer with no text in the language", () => {
    it("gives an empty text", () => {
      const [question] = createTestDraft().questions;

      question.answers[1].copies = [];

      expect(toAnswerListItems(question, "pl")[1].text).toBe("");
    });
  });

  describe("given an answer whose step is not a text", () => {
    it("treats it as a custom answer", () => {
      const [question] = createTestDraft().questions;

      question.answers[0].config = [{ key: "step", value: 3 }];

      expect(toAnswerListItems(question, "pl")[0].step).toBeNull();
    });
  });

  describe("given a question with no answers", () => {
    it("lists nothing", () => {
      const [question] = createTestDraft().questions;

      expect(toAnswerListItems({ ...question, answers: [] }, "pl")).toEqual([]);
    });
  });
});
