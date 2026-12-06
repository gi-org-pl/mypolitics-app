import { describe, expect, it } from "vitest";

import type { QuizDraftIssue } from "@/types/quiz-draft";
import {
  ANSWER_SCALE,
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findIssuePlace } from "./findIssuePlace";

const issue = (
  code: QuizDraftIssue["code"],
  entityId?: string,
  tab: QuizDraftIssue["tab"] = "questions",
): QuizDraftIssue => ({ code, tab, entityId, blocking: true });

describe("findIssuePlace()", () => {
  const draft = createTestDraft();

  describe("given an item of another tab", () => {
    it("has no place in Pytania", () => {
      expect(
        findIssuePlace(draft, issue("axis.side", QUESTION_ID, "basics")),
      ).toBeNull();
    });
  });

  describe("given an item of Pytania that is about no entity", () => {
    it("has no place", () => {
      expect(findIssuePlace(draft, issue("questions.few"))).toBeNull();
    });
  });

  describe("given an item about an entity that is not in any question", () => {
    it("has no place", () => {
      expect(findIssuePlace(draft, issue("question.text", "gone"))).toBeNull();
    });
  });

  describe("given an item about an answer", () => {
    it("opens its question on Odpowiedzi", () => {
      expect(findIssuePlace(draft, issue("answer.text", ANSWER_SCALE))).toEqual(
        { questionId: QUESTION_ID, tab: "answers" },
      );
    });
  });

  describe("given a question without answers", () => {
    it("opens it on Odpowiedzi", () => {
      expect(
        findIssuePlace(draft, issue("question.answers", QUESTION_ID)),
      ).toEqual({ questionId: QUESTION_ID, tab: "answers" });
    });
  });

  describe("given a question no answer of which counts", () => {
    it("opens it on Dopasowanie", () => {
      expect(
        findIssuePlace(draft, issue("question.unmatched", QUESTION_ID)),
      ).toEqual({ questionId: QUESTION_ID, tab: "matching" });
    });
  });

  describe("given a question without text", () => {
    it("opens its card and leaves the sub-tab as it is", () => {
      expect(
        findIssuePlace(draft, issue("question.text", QUESTION_ID)),
      ).toEqual({ questionId: QUESTION_ID });
    });
  });
});
