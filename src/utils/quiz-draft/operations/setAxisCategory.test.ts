import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setAxisCategory } from "./setAxisCategory";

describe("setAxisCategory()", () => {
  describe("given a category of the quiz that the axis leads", () => {
    it("puts the axis in it and marks it as the group's name", () => {
      const axis = setAxisCategory(
        createTestDraft(),
        AXIS_ID,
        CATEGORY_ID,
        true,
      ).axes[0];

      expect(axis.categoryId).toBe(CATEGORY_ID);
      expect(axis.config).toEqual([{ key: "groupLead", value: true }]);
    });
  });

  describe("given the axis stops leading", () => {
    it("removes the setting, so that it reads as the default", () => {
      const led = setAxisCategory(
        createTestDraft(),
        AXIS_ID,
        CATEGORY_ID,
        true,
      );

      expect(
        setAxisCategory(led, AXIS_ID, CATEGORY_ID, false).axes[0].config,
      ).toEqual([]);
    });
  });

  describe("given no category", () => {
    it("leaves the axis uncategorised and leading nothing", () => {
      const axis = setAxisCategory(createTestDraft(), AXIS_ID, null, true)
        .axes[0];

      expect(axis.categoryId).toBeNull();
      expect(axis.config).toEqual([]);
    });
  });

  describe("given a category the quiz does not have", () => {
    it("changes nothing", () => {
      expect(
        setAxisCategory(createTestDraft(), AXIS_ID, "unknown", false),
      ).toEqual(createTestDraft());
    });
  });

  describe("given another axis", () => {
    it("leaves this one as it is", () => {
      expect(
        setAxisCategory(createTestDraft(), "x", null, false).axes[0],
      ).toEqual(createTestDraft().axes[0]);
    });
  });
});
