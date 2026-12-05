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

import { changeAxisKind } from "./changeAxisKind";

const NEW_ID = "00000000-0000-4000-8000-0000000000cc";

const compassWithStack = () => {
  const draft = createTestDraft();

  draft.orientations.push({
    id: NEW_ID,
    kind: "pole",
    position: 2,
    linkedOrientationIds: [],
    config: [],
    copies: [],
  });
  draft.axes[0].kind = "compass_y";
  draft.axes[0].sides.start = [ORIENTATION_A, NEW_ID];

  return draft;
};

describe("changeAxisKind()", () => {
  describe("given a compass axis with a stack, made regular", () => {
    it("keeps the orientation the author chose", () => {
      const axis = changeAxisKind(compassWithStack(), AXIS_ID, "regular", {
        start: NEW_ID,
      }).axes[0];

      expect(axis.kind).toBe("regular");
      expect(axis.sides).toEqual({ start: [NEW_ID], end: [ORIENTATION_B] });
    });

    it("keeps the first orientation when no choice is given", () => {
      expect(
        changeAxisKind(compassWithStack(), AXIS_ID, "regular").axes[0].sides
          .start,
      ).toEqual([ORIENTATION_A]);
    });
  });

  describe("given a regular axis made a compass one", () => {
    it("keeps every orientation", () => {
      expect(
        changeAxisKind(createTestDraft(), AXIS_ID, "compass_x").axes[0].sides,
      ).toEqual({
        start: [ORIENTATION_A],
        end: [ORIENTATION_B],
      });
    });
  });

  describe("given an unknown kind", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(changeAxisKind(base, AXIS_ID, "diagonal")).toBe(base);
    });
  });
});
