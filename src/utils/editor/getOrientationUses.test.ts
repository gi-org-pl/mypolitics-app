import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";

import { getOrientationUses } from "./getOrientationUses";

describe("getOrientationUses()", () => {
  describe("given an orientation used in an answer, an axis and a module", () => {
    it("counts the question and answer, names the axis and the module", () => {
      expect(
        getOrientationUses(createTestDraft(), ORIENTATION_A, i18n),
      ).toEqual({
        questions: 1,
        answers: 1,
        axes: ["Transport"],
        modules: [getModuleTypeName("header", i18n)],
      });
    });
  });

  describe("given an orientation in no answer, on an axis without a name", () => {
    it("counts no question and names the axis as having no name", () => {
      const draft = createTestDraft();
      const unnamed: QuizDraft = {
        ...draft,
        axes: draft.axes.map((axis) => ({ ...axis, copies: [] })),
      };

      expect(getOrientationUses(unnamed, ORIENTATION_B, i18n)).toMatchObject({
        questions: 0,
        answers: 0,
        axes: ["bez nazwy"],
      });
    });
  });

  describe("given an orientation used nowhere", () => {
    it("is no use", () => {
      expect(getOrientationUses(createTestDraft(), "unused", i18n)).toEqual({
        questions: 0,
        answers: 0,
        axes: [],
        modules: [],
      });
    });
  });
});
