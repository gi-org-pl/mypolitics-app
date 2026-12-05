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

import { updateEntityKeys } from "./updateEntityKeys";

const addFlag = (lists: {
  config: { key: string; value: string | number | boolean }[];
  copies: [] | { key: string; lang: string; value: string }[];
}) => ({
  ...lists,
  config: [...lists.config, { key: "flag", value: true }],
});

describe("updateEntityKeys()", () => {
  describe("given each kind of entity", () => {
    it("changes the keys of that entity", () => {
      const base = createTestDraft();

      expect(
        updateEntityKeys(base, { entity: "quiz" }, addFlag).config,
      ).toContainEqual({ key: "flag", value: true });
      expect(
        updateEntityKeys(
          base,
          { entity: "orientation", id: ORIENTATION_B },
          addFlag,
        ).orientations[1].config,
      ).toContainEqual({ key: "flag", value: true });
      expect(
        updateEntityKeys(base, { entity: "category", id: CATEGORY_ID }, addFlag)
          .categories[0].config,
      ).toContainEqual({ key: "flag", value: true });
      expect(
        updateEntityKeys(base, { entity: "axis", id: AXIS_ID }, addFlag).axes[0]
          .config,
      ).toContainEqual({ key: "flag", value: true });
      expect(
        updateEntityKeys(base, { entity: "question", id: QUESTION_ID }, addFlag)
          .questions[0].config,
      ).toContainEqual({ key: "flag", value: true });
      expect(
        updateEntityKeys(
          base,
          { entity: "answer", questionId: QUESTION_ID, id: ANSWER_CUSTOM },
          addFlag,
        ).questions[0].answers[1].config,
      ).toContainEqual({ key: "flag", value: true });
    });
  });

  describe("given an unknown id", () => {
    it("changes nothing", () => {
      expect(
        updateEntityKeys(
          createTestDraft(),
          { entity: "axis", id: "x" },
          addFlag,
        ),
      ).toEqual(createTestDraft());
    });
  });
});
