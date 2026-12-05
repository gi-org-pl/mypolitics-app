import { describe, expect, it } from "vitest";

import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import {
  createEmptyQuiz,
  createReadySampleQuiz,
  createSampleQuiz,
  SAMPLE_MODULE_IDS,
  SAMPLE_QUESTION_IDS,
} from "./sampleQuiz.fixtures";

describe("editor fixtures", () => {
  describe("the sample quiz of the design", () => {
    it("is a valid draft that reads with no repairs", () => {
      const draft = createSampleQuiz();

      expect(readQuizDraft(draft)).toEqual({ ok: true, draft, notices: [] });
    });

    it("has 20 orientations in four kinds, 3 axes, 3 categories and 6 questions", () => {
      const draft = createSampleQuiz();

      expect(draft.orientations).toHaveLength(20);
      expect(new Set(draft.orientations.map(({ kind }) => kind))).toEqual(
        new Set(["organisation", "idea", "identity", "pole"]),
      );
      expect([
        draft.axes.length,
        draft.categories.length,
        draft.questions.length,
      ]).toEqual([3, 3, 6]);
    });

    it("has the three things left to do of the design", () => {
      expect(validateQuizDraft(createSampleQuiz())).toEqual([
        {
          code: "question.unmatched",
          tab: "questions",
          entityId: SAMPLE_QUESTION_IDS[1],
          blocking: true,
        },
        {
          code: "question.text",
          tab: "questions",
          entityId: SAMPLE_QUESTION_IDS[5],
          blocking: true,
        },
        {
          code: "module.references",
          tab: "results",
          entityId: SAMPLE_MODULE_IDS[4],
          blocking: true,
        },
      ]);
    });
  });

  describe("the ready sample quiz", () => {
    it("is valid and has nothing left to do", () => {
      const draft = createReadySampleQuiz();

      expect(readQuizDraft(draft)).toEqual({ ok: true, draft, notices: [] });
      expect(validateQuizDraft(draft)).toEqual([]);
    });
  });

  describe("the empty quiz", () => {
    it("is valid and asks for orientations, questions and a module", () => {
      const draft = createEmptyQuiz();

      expect(readQuizDraft(draft)).toEqual({ ok: true, draft, notices: [] });
      expect(validateQuizDraft(draft).map(({ code }) => code)).toEqual([
        "orientations.none",
        "questions.few",
        "modules.none",
      ]);
    });
  });
});
