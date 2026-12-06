import { describe, expect, it } from "vitest";

import {
  CATEGORY_ID,
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toQuestionRows } from "./toQuestionRows";

describe("toQuestionRows()", () => {
  describe("given a draft with a question", () => {
    it("shows its number, text, category and number of answers", () => {
      expect(toQuestionRows(createTestDraft())).toEqual([
        {
          id: QUESTION_ID,
          number: 1,
          text: "Centrum bez samochodów?",
          explanation: "",
          categoryId: CATEGORY_ID,
          answerCount: 2,
        },
      ]);
    });
  });

  describe("given a question with an explanation and one without text", () => {
    it("reads the explanation and gives an empty text, numbering in order", () => {
      const draft = createTestDraft();
      const [first] = draft.questions;

      draft.questions = [
        {
          ...first,
          copies: [
            ...first.copies,
            { key: "explanation", lang: "pl", value: "Bo tak" },
          ],
        },
        { ...first, id: "q2", copies: [], categoryId: null, answers: [] },
      ];

      const rows = toQuestionRows(draft);

      expect(rows[0].explanation).toBe("Bo tak");
      expect(rows[1]).toMatchObject({
        number: 2,
        text: "",
        categoryId: null,
        answerCount: 0,
      });
    });
  });

  describe("given a draft with no questions", () => {
    it("returns no rows", () => {
      expect(toQuestionRows({ ...createTestDraft(), questions: [] })).toEqual(
        [],
      );
    });
  });
});
