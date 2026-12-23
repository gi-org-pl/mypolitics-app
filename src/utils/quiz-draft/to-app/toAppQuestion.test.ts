import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toAppQuestion } from "./toAppQuestion";

describe("toAppQuestion()", () => {
  describe("given a question with a custom answer", () => {
    it("is a question with custom answers, and the custom answer has no step", () => {
      const question = createTestDraft().questions[0];

      question.answers[1].config = [{ key: "weight", value: 3 }];

      const mapped = toAppQuestion(question, "pl", "pl");

      expect(mapped.answerType).toBe("one-of-many");
      expect(mapped.possibleAnswers[1]).toMatchObject({
        weight: 3,
        step: undefined,
      });
    });
  });

  describe("given a question with no text and no answers", () => {
    it("has empty text and is not a scale question", () => {
      const question = {
        ...createTestDraft().questions[0],
        copies: [],
        answers: [],
        categoryId: null,
      };
      const mapped = toAppQuestion(question, "pl", "pl");

      expect([mapped.text, mapped.answerType, mapped.categoryId]).toEqual([
        "",
        "one-of-many",
        undefined,
      ]);
    });
  });

  describe("given an answer with a step the table does not know", () => {
    it.each(["neutral", "constructor"])("has no step for %s", (step) => {
      const question = createTestDraft().questions[0];

      question.answers[0].config = [{ key: "step", value: step }];

      expect(
        toAppQuestion(question, "pl", "pl").possibleAnswers[0].step,
      ).toBeUndefined();
    });
  });

  describe("given an answer without text", () => {
    it("gives it empty text", () => {
      const question = createTestDraft().questions[0];

      question.answers[0].copies = [];

      expect(toAppQuestion(question, "pl", "pl").possibleAnswers[0].text).toBe(
        "",
      );
    });
  });
});
