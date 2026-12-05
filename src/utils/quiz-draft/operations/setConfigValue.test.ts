import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  createTestDraft,
  ORIENTATION_A,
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
  describe("given an answer's weight or step", () => {
    it("keeps every effect of the answer in line", () => {
      const ref = {
        entity: "answer" as const,
        questionId: QUESTION_ID,
        id: ANSWER_SCALE,
      };
      const weighted = setConfigValue(createTestDraft(), ref, "weight", 4);
      const stepped = setConfigValue(
        createTestDraft(),
        { ...ref, id: ANSWER_CUSTOM },
        "step",
        "agree",
      );

      expect(weighted.questions[0].answers[0].effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 4 },
      ]);
      expect(stepped.questions[0].answers[1].config).toEqual([
        { key: "step", value: "agree" },
        { key: "weight", value: 1 },
      ]);
    });

    it("refuses a value of the wrong type", () => {
      const base = createTestDraft();
      const ref = {
        entity: "answer" as const,
        questionId: QUESTION_ID,
        id: ANSWER_SCALE,
      };

      expect(setConfigValue(base, ref, "weight", "4")).toBe(base);
      expect(setConfigValue(base, ref, "step", 1)).toBe(base);
    });
  });
});
