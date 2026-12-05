import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeListItem } from "./removeListItem";

describe("removeListItem()", () => {
  describe("given an orientation", () => {
    it("removes it from every answer, axis side, module and link", () => {
      const base = createTestDraft();

      base.orientations[1].linkedOrientationIds = [ORIENTATION_A];

      const draft = removeListItem(base, "orientations", ORIENTATION_A);

      expect(
        draft.orientations.map(({ id, position }) => [id, position]),
      ).toEqual([[ORIENTATION_B, 0]]);
      expect(draft.orientations[0].linkedOrientationIds).toEqual([]);
      expect(draft.questions[0].answers[0].effects).toEqual([]);
      expect(draft.axes[0].sides).toEqual({ start: [], end: [ORIENTATION_B] });
      expect(draft.resultModules[0].orientationIds).toEqual([ORIENTATION_B]);
    });
  });

  describe("given an axis", () => {
    it("removes it from every module", () => {
      const base = createTestDraft();

      base.resultModules[0].axisIds = [AXIS_ID];

      const draft = removeListItem(base, "axes", AXIS_ID);

      expect(draft.axes).toEqual([]);
      expect(draft.resultModules[0].axisIds).toEqual([]);
    });
  });

  describe("given a category", () => {
    it("leaves its questions and axes uncategorised", () => {
      const draft = removeListItem(
        createTestDraft(),
        "categories",
        CATEGORY_ID,
      );

      expect(draft.categories).toEqual([]);
      expect(draft.questions[0].categoryId).toBeNull();
      expect(draft.axes[0].categoryId).toBeNull();
    });
  });

  describe("given a question or a module", () => {
    it("removes it and nothing else", () => {
      expect(
        removeListItem(createTestDraft(), "questions", QUESTION_ID).questions,
      ).toEqual([]);
      expect(
        removeListItem(createTestDraft(), "resultModules", MODULE_ID)
          .resultModules,
      ).toEqual([]);
    });
  });
});
