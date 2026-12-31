import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  DRAFT_ID,
  ORIENTATION_A,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { replaceDraftContent } from "./replaceDraftContent";

const LIVE_QUIZ = {
  kind: "api",
  ref: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
  importedAt: "2026-12-01T12:00:00.000Z",
} as const;
const OTHER_QUIZ = {
  ...LIVE_QUIZ,
  ref: "4f1e2d3c-5b6a-4798-8a9b-000000000009",
};
const REVIEW = { note: "Pytanie 4.", submittedAt: "2026-12-05T09:00:00.000Z" };

const createEmptyDraft = (changes: Partial<QuizDraft> = {}): QuizDraft => ({
  ...createTestDraft(),
  revision: 7,
  copies: [],
  orientations: [],
  questions: [],
  ...changes,
});

const createContent = (changes: Partial<QuizDraft> = {}): QuizDraft => ({
  ...createTestDraft(),
  id: "00000000-0000-4000-8000-0000000000aa",
  revision: 3,
  status: "approved",
  ...changes,
});

describe("replaceDraftContent()", () => {
  describe("given a draft and other content", () => {
    it("takes all of the content, its questions and orientations with their ids", () => {
      const replaced = replaceDraftContent(createEmptyDraft(), createContent());

      expect(replaced.questions.map(({ id }) => id)).toEqual([QUESTION_ID]);
      expect(replaced.orientations[0].id).toBe(ORIENTATION_A);
      expect(replaced).toEqual({ ...createTestDraft(), revision: 7 });
    });

    it("stays the same draft: its id, revision, status and review", () => {
      expect(
        replaceDraftContent(
          createEmptyDraft({ review: REVIEW }),
          createContent({ review: { ...REVIEW, note: "Z pliku." } }),
        ),
      ).toMatchObject({
        id: DRAFT_ID,
        revision: 7,
        status: "draft",
        review: REVIEW,
      });
    });
  });

  describe.each([
    ["with no quiz", undefined],
    ["of the same quiz", LIVE_QUIZ],
    ["of another quiz", OTHER_QUIZ],
  ])("given a new version of a live quiz and content %s", (_name, source) => {
    it("stays a version of its own quiz", () => {
      expect(
        replaceDraftContent(
          createEmptyDraft({ source: LIVE_QUIZ }),
          createContent({ source }),
        ).source,
      ).toEqual(LIVE_QUIZ);
    });
  });

  describe("given a draft of no quiz and content of a live one", () => {
    it("does not become a version of that quiz", () => {
      expect(
        replaceDraftContent(
          createEmptyDraft(),
          createContent({ source: OTHER_QUIZ }),
        ),
      ).not.toHaveProperty("source");
    });
  });
});
