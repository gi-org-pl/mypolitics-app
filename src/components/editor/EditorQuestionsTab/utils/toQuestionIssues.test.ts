import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { QuizDraftIssue } from "@/types/quiz-draft";

import { toQuestionIssues } from "./toQuestionIssues";

const issue = (
  code: QuizDraftIssue["code"],
  entityId?: string,
): QuizDraftIssue => ({ code, tab: "questions", entityId, blocking: true });

describe("toQuestionIssues()", () => {
  describe("given the items of a question", () => {
    it("collects their messages by question id, in order", () => {
      const messages = toQuestionIssues(
        [
          issue("question.text", "q1"),
          issue("question.answers", "q1"),
          issue("question.unmatched", "q2"),
        ],
        i18n,
      );

      expect(messages.get("q1")).toEqual([
        "Wpisz treść pytania",
        "Dodaj odpowiedzi",
      ]);
      expect(messages.get("q2")).toEqual([
        "Żadna odpowiedź nie wpływa na wynik",
      ]);
    });
  });

  describe("given items that a card does not show on its band", () => {
    it("leaves out an answer's item, a quiz-wide one and one of no entity", () => {
      const messages = toQuestionIssues(
        [
          issue("answer.text", "a1"),
          issue("questions.few"),
          issue("question.text"),
          issue("limit.answers", "q1"),
        ],
        i18n,
      );

      expect(messages.size).toBe(0);
    });
  });

  describe("given no items", () => {
    it("returns an empty map", () => {
      expect(toQuestionIssues([], i18n).size).toBe(0);
    });
  });
});
