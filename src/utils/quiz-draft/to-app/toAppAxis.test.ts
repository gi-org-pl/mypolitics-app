import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toAppAxis } from "./toAppAxis";

describe("toAppAxis()", () => {
  describe("given a compass axis in a category", () => {
    it("names its type and category as the app reads them", () => {
      const { axes, categories } = createTestDraft();
      const axis = toAppAxis(
        { ...axes[0], kind: "compass_y" },
        categories,
        "pl",
        "pl",
      );

      expect([
        axis.type,
        axis.categoryId,
        axis.categoryName,
        axis.isMain,
        axis.negativeOrientationIds.length,
      ]).toEqual(["compass_y_axis", axes[0].categoryId, "Transport", false, 1]);
    });
  });

  describe("given an axis of an unknown kind, in no category, leading its group", () => {
    it("keeps the kind and has no category", () => {
      const { axes, categories } = createTestDraft();
      const axis = toAppAxis(
        {
          ...axes[0],
          kind: "spiral",
          categoryId: null,
          config: [{ key: "groupLead", value: true }],
        },
        categories,
        "pl",
        "pl",
      );

      expect([
        axis.type,
        axis.categoryId,
        axis.categoryName,
        axis.isMain,
      ]).toEqual(["spiral", undefined, undefined, true]);
    });

    it("keeps a kind named like a property of every object", () => {
      const { axes, categories } = createTestDraft();
      const axis = { ...axes[0], kind: "constructor" };

      expect(toAppAxis(axis, categories, "pl", "pl").type).toBe("constructor");
    });
  });
});
