import { describe, expect, it } from "vitest";

import {
  createReadyDraft,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { validateQuizDraft } from "./validateQuizDraft";

describe("validateQuizDraft()", () => {
  describe("given a ready quiz", () => {
    it("lists nothing", () => {
      expect(validateQuizDraft(createReadyDraft())).toEqual([]);
    });
  });

  describe("given gaps on every tab", () => {
    it("lists the quiz, then axes, questions and modules", () => {
      const draft = createReadyDraft();

      draft.axes[0].sides.end = [];
      draft.questions[1].copies = [];
      draft.resultModules[0].orientationIds = [];

      expect(validateQuizDraft(draft).map(({ code }) => code)).toEqual([
        "axis.side",
        "question.text",
        "header.orientations",
      ]);
    });
  });

  describe("given the small test quiz", () => {
    it("asks for more questions", () => {
      expect(
        validateQuizDraft(createTestDraft()).map(({ code }) => code),
      ).toEqual(["questions.few"]);
    });
  });
});
