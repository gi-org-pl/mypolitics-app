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

import { addToAxisSide } from "./addToAxisSide";

const NEW_ID = "00000000-0000-4000-8000-0000000000cc";

const withThird = () => {
  const draft = createTestDraft();

  draft.orientations.push({
    id: NEW_ID,
    kind: "pole",
    position: 2,
    linkedOrientationIds: [],
    config: [],
    copies: [],
  });

  return draft;
};

describe("addToAxisSide()", () => {
  describe("given a regular axis", () => {
    it("replaces the orientation at that end", () => {
      expect(
        addToAxisSide(withThird(), AXIS_ID, "start", NEW_ID).axes[0].sides
          .start,
      ).toEqual([NEW_ID]);
    });
  });

  describe("given a compass axis", () => {
    it("adds the orientation to the stack once", () => {
      const base = withThird();

      base.axes[0].kind = "compass_x";

      const once = addToAxisSide(base, AXIS_ID, "start", NEW_ID);

      expect(once.axes[0].sides.start).toEqual([ORIENTATION_A, NEW_ID]);
      expect(
        addToAxisSide(once, AXIS_ID, "start", NEW_ID).axes[0].sides.start,
      ).toEqual([ORIENTATION_A, NEW_ID]);
    });
  });

  describe("given the orientation already on the other end", () => {
    it("changes nothing", () => {
      expect(
        addToAxisSide(createTestDraft(), AXIS_ID, "start", ORIENTATION_B)
          .axes[0].sides,
      ).toEqual({
        start: [ORIENTATION_A],
        end: [ORIENTATION_B],
      });
    });
  });

  describe("given an orientation the draft does not have", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(addToAxisSide(base, AXIS_ID, "start", "x")).toBe(base);
    });
  });
});
