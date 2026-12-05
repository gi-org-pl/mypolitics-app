import { describe, expect, it } from "vitest";

import {
  ANSWER_STEPS,
  AXIS_KINDS,
  ORIENTATION_KINDS,
  QUIZ_DRAFT_KEYS,
} from "./quiz-draft";

describe("quiz draft tables", () => {
  describe("the answer steps", () => {
    it("are the four steps of the agreement scale, with no neutral step", () => {
      expect(Object.keys(ANSWER_STEPS)).toEqual([
        "agree_strongly",
        "agree",
        "disagree",
        "disagree_strongly",
      ]);
    });

    it("are the options of the answer's step key", () => {
      expect(QUIZ_DRAFT_KEYS.answer.step.options).toEqual(
        Object.keys(ANSWER_STEPS),
      );
    });
  });

  describe("the orientation kinds", () => {
    it("are the nine kinds, ending with other", () => {
      const kinds = Object.keys(ORIENTATION_KINDS);

      expect(kinds).toHaveLength(9);
      expect(kinds.at(-1)).toBe("other");
    });
  });

  describe("the axis kinds", () => {
    it("take one orientation per side on a regular axis and any number in the compass", () => {
      expect(AXIS_KINDS.regular.sideLimit).toBe(1);
      expect(AXIS_KINDS.compass_x.sideLimit).toBeUndefined();
      expect(AXIS_KINDS.compass_y.sideLimit).toBeUndefined();
    });
  });
});
