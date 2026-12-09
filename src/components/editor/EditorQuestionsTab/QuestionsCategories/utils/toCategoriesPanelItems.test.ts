import { describe, expect, it } from "vitest";

import {
  CATEGORY_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toCategoriesPanelItems } from "./toCategoriesPanelItems";

describe("toCategoriesPanelItems()", () => {
  describe("given a category with a question and an axis", () => {
    it("shows its name, counts, visibility and the default importance", () => {
      expect(toCategoriesPanelItems(createTestDraft())).toEqual([
        {
          id: CATEGORY_ID,
          name: "Transport",
          questionCount: 1,
          axisCount: 1,
          isHidden: false,
          importance: 1,
        },
      ]);
    });
  });

  describe("given a hidden category with its own importance", () => {
    it("shows both", () => {
      const draft = createTestDraft();

      draft.categories[0].config = [
        { key: "hidden", value: true },
        { key: "importance", value: 2 },
      ];

      expect(toCategoriesPanelItems(draft)[0]).toMatchObject({
        isHidden: true,
        importance: 2,
      });
    });
  });

  describe("given an importance that is not a number", () => {
    it("falls back to the default importance", () => {
      const draft = createTestDraft();

      draft.categories[0].config = [{ key: "importance", value: "high" }];

      expect(toCategoriesPanelItems(draft)[0].importance).toBe(1);
    });
  });

  describe("given categories out of order, one with no name", () => {
    it("lists them by position and counts only what is in each", () => {
      const draft = createTestDraft();

      draft.categories = [
        { id: "c2", position: 1, config: [], copies: [] },
        { ...draft.categories[0], position: 0 },
      ];

      const items = toCategoriesPanelItems(draft);

      expect(items.map(({ id }) => id)).toEqual([CATEGORY_ID, "c2"]);
      expect(items[1]).toMatchObject({
        name: "",
        questionCount: 0,
        axisCount: 0,
      });
    });
  });

  describe("given no categories", () => {
    it("lists nothing", () => {
      expect(
        toCategoriesPanelItems({ ...createTestDraft(), categories: [] }),
      ).toEqual([]);
    });
  });
});
