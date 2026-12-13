import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findQuestionIssues } from "./findQuestionIssues";

const question = () => createTestDraft().questions[0];

describe("findQuestionIssues()", () => {
  describe("given a question with text and two answers, one matched", () => {
    it("finds nothing", () => {
      expect(findQuestionIssues(question(), "pl")).toEqual([]);
    });
  });

  describe("given a question with no text", () => {
    it("lists question.text at the question", () => {
      const each = question();

      each.copies = [];

      expect(findQuestionIssues(each, "pl")).toEqual([
        {
          code: "question.text",
          tab: "questions",
          entityId: QUESTION_ID,
          blocking: true,
        },
      ]);
    });
  });

  describe("given a question with one answer", () => {
    it("lists question.answers", () => {
      const each = question();

      each.answers = [each.answers[0]];

      expect(findQuestionIssues(each, "pl").map(({ code }) => code)).toEqual([
        "question.answers",
      ]);
    });
  });

  describe("given an answer whose text is blank in the default language", () => {
    it("lists answer.text at the answer", () => {
      const each = question();

      each.answers[1].copies = [{ key: "text", lang: "pl", value: " " }];

      expect(findQuestionIssues(each, "pl")).toEqual([
        {
          code: "answer.text",
          tab: "questions",
          entityId: ANSWER_CUSTOM,
          blocking: true,
        },
      ]);
    });
  });

  describe("given no answer that feeds an orientation", () => {
    it("lists question.unmatched as a note that does not block", () => {
      const each = question();

      each.answers[0].effects = [];

      expect(findQuestionIssues(each, "pl")).toEqual([
        {
          code: "question.unmatched",
          blocking: false,
          tab: "questions",
          entityId: each.id,
        },
      ]);
    });
  });

  describe("given an unmatched answer next to a matched one", () => {
    it("finds nothing - an answer may not affect the result", () => {
      expect(
        findQuestionIssues(question(), "pl").map(({ code }) => code),
      ).not.toContain("question.unmatched");
    });
  });

  describe("given more than twelve answers", () => {
    it("warns without blocking", () => {
      const each = question();

      each.answers = Array.from({ length: 13 }, () => each.answers[0]);

      expect(findQuestionIssues(each, "pl")).toEqual([
        {
          code: "limit.answers",
          tab: "questions",
          entityId: QUESTION_ID,
          blocking: false,
        },
      ]);
    });
  });

  describe("given texts in another language only", () => {
    it("checks the default language", () => {
      const each = question();

      each.copies = [{ key: "text", lang: "en", value: "Question" }];

      expect(findQuestionIssues(each, "pl").map(({ code }) => code)).toEqual([
        "question.text",
      ]);
    });
  });
});
