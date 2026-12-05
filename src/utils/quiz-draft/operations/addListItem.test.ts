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

import { addListItem } from "./addListItem";

const NEW_ID = "00000000-0000-4000-8000-0000000000cc";

const category = { id: NEW_ID, config: [], copies: [] };

describe("addListItem()", () => {
  describe("given no index", () => {
    it("adds the item at the end with the next position", () => {
      const draft = addListItem(createTestDraft(), "categories", category);

      expect(
        draft.categories.map(({ id, position }) => [id, position]),
      ).toEqual([
        [CATEGORY_ID, 0],
        [NEW_ID, 1],
      ]);
    });
  });

  describe("given an index", () => {
    it("inserts the item there and renumbers", () => {
      const draft = addListItem(createTestDraft(), "categories", category, 0);

      expect(draft.categories.map(({ id }) => id)).toEqual([
        NEW_ID,
        CATEGORY_ID,
      ]);
      expect(draft.categories[1].position).toBe(1);
    });
  });

  describe("given an index past the end", () => {
    it("adds the item at the end", () => {
      expect(
        addListItem(createTestDraft(), "categories", category, 9).categories[1]
          .id,
      ).toBe(NEW_ID);
    });
  });
});
