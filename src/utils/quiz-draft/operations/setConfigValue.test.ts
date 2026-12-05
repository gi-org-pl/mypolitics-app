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

import { setConfigValue } from "./setConfigValue";

describe("setConfigValue()", () => {
  describe("given a known key and a value it accepts", () => {
    it("writes it, replacing the stored value", () => {
      const draft = setConfigValue(
        createTestDraft(),
        { entity: "orientation", id: ORIENTATION_A },
        "color",
        "#000000",
      );

      expect(draft.orientations[0].config).toEqual([
        { key: "color", value: "#000000" },
      ]);
    });
  });

  describe("given a value the key refuses", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(
        setConfigValue(
          base,
          { entity: "orientation", id: ORIENTATION_A },
          "color",
          "blue",
        ),
      ).toBe(base);
    });
  });

  describe("given a key the table does not list, or a text key", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(
        setConfigValue(base, { entity: "axis", id: AXIS_ID }, "flip", true),
      ).toBe(base);
      expect(
        setConfigValue(base, { entity: "axis", id: AXIS_ID }, "name", "x"),
      ).toBe(base);
    });
  });
});
