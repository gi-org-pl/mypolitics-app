import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeFromAxisSide } from "./removeFromAxisSide";

describe("removeFromAxisSide()", () => {
  describe("given an orientation at that end", () => {
    it("takes it off", () => {
      expect(
        removeFromAxisSide(createTestDraft(), AXIS_ID, "end", ORIENTATION_B)
          .axes[0].sides,
      ).toEqual({
        start: [ORIENTATION_A],
        end: [],
      });
    });
  });

  describe("given another axis", () => {
    it("changes nothing", () => {
      expect(
        removeFromAxisSide(createTestDraft(), "x", "end", ORIENTATION_B),
      ).toEqual(createTestDraft());
    });
  });
});
