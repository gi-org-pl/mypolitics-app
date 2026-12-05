import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { validateQuizDraft } from "./validateQuizDraft";

const createReadyDraft = () => {
  const draft = createTestDraft();
  const [question] = draft.questions;

  draft.questions = [0, 1, 2].map((position) => ({
    ...question,
    id: `00000000-0000-4000-8000-00000000070${position}`,
    position,
    answers: question.answers.map((answer, index) => ({
      ...answer,
      id: `00000000-0000-4000-8000-0000000007${position}${index}`,
    })),
  }));

  return draft;
};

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
