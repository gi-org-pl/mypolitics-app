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

import { moveListItem } from "./moveListItem";

describe("moveListItem()", () => {
  describe("given an item and a new index", () => {
    it("moves it and renumbers", () => {
      const draft = moveListItem(
        createTestDraft(),
        "orientations",
        ORIENTATION_B,
        0,
      );

      expect(
        draft.orientations.map(({ id, position }) => [id, position]),
      ).toEqual([
        [ORIENTATION_B, 0],
        [ORIENTATION_A, 1],
      ]);
    });
  });

  describe("given an index out of range", () => {
    it("clamps it", () => {
      expect(
        moveListItem(createTestDraft(), "orientations", ORIENTATION_A, 9)
          .orientations[1].id,
      ).toBe(ORIENTATION_A);
      expect(
        moveListItem(createTestDraft(), "orientations", ORIENTATION_B, -3)
          .orientations[0].id,
      ).toBe(ORIENTATION_B);
    });
  });

  describe("given an unknown id", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(moveListItem(base, "axes", "x", 0)).toBe(base);
    });
  });
});
