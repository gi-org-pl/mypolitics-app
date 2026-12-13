import { describe, expect, it } from "vitest";

import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import {
  createMypoliticsQuizSnapshot,
  createPresidentialQuizSnapshot,
  PRESIDENTIAL_UNMATCHED_QUESTION_ID,
} from "./liveQuizzes.fixtures";

const sizeOf = (draft: ReturnType<typeof createMypoliticsQuizSnapshot>) => [
  draft.questions.length,
  draft.orientations.length,
  draft.axes.length,
  draft.categories.length,
  draft.resultModules.length,
];

describe("editor fixtures", () => {
  describe("the identity quiz as imported from the API", () => {
    it("is a valid draft that reads with no repairs", () => {
      const draft = createMypoliticsQuizSnapshot();

      expect(readQuizDraft(draft)).toEqual({ ok: true, draft, notices: [] });
    });

    it("is the import of a live quiz, at its real size", () => {
      const draft = createMypoliticsQuizSnapshot();

      expect(draft.source).toMatchObject({ kind: "api", ref: draft.id });
      expect(draft.copies).toContainEqual({
        key: "title",
        lang: "pl",
        value: "myPolitics Quiz Tożsamościowy",
      });
      expect(sizeOf(draft)).toEqual([102, 58, 18, 5, 5]);
    });

    it("has nothing left to do", () => {
      expect(validateQuizDraft(createMypoliticsQuizSnapshot())).toEqual([]);
    });
  });

  describe("the presidential quiz as imported from the API", () => {
    it("is a valid draft that reads with no repairs", () => {
      const draft = createPresidentialQuizSnapshot();

      expect(readQuizDraft(draft)).toEqual({ ok: true, draft, notices: [] });
    });

    it("is the import of a live quiz, at its real size", () => {
      const draft = createPresidentialQuizSnapshot();

      expect(draft.source).toMatchObject({ kind: "api", ref: draft.id });
      expect(draft.copies).toContainEqual({
        key: "title",
        lang: "pl",
        value: "Barometr Prezydencki 2025",
      });
      expect(sizeOf(draft)).toEqual([77, 23, 0, 6, 4]);
    });

    it("lists its voting question, which matches no orientation and has many answers", () => {
      expect(validateQuizDraft(createPresidentialQuizSnapshot())).toEqual([
        {
          code: "question.unmatched",
          blocking: false,
          tab: "questions",
          entityId: PRESIDENTIAL_UNMATCHED_QUESTION_ID,
        },
        {
          code: "limit.answers",
          blocking: false,
          tab: "questions",
          entityId: PRESIDENTIAL_UNMATCHED_QUESTION_ID,
        },
      ]);
    });
  });

  describe("both snapshots", () => {
    it("are two different live quizzes", () => {
      expect(createMypoliticsQuizSnapshot().id).not.toBe(
        createPresidentialQuizSnapshot().id,
      );
    });

    it("give a new copy on every call", () => {
      const first = createPresidentialQuizSnapshot();

      first.questions.pop();

      expect(createPresidentialQuizSnapshot().questions).toHaveLength(77);
    });
  });
});
