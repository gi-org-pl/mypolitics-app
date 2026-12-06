import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setAxisSide } from "./setAxisSide";

const createEmptyAxisDraft = (kind: string): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    axes: [{ ...draft.axes[0], kind, sides: { start: [], end: [] } }],
  };
};

describe("setAxisSide()", () => {
  describe("given a regular axis", () => {
    it("keeps the first orientation of the list", () => {
      expect(
        setAxisSide(createEmptyAxisDraft("regular"), AXIS_ID, "start", [
          ORIENTATION_B,
          ORIENTATION_A,
        ]).axes[0].sides.start,
      ).toEqual([ORIENTATION_B]);
    });

    it("empties the end with an empty list", () => {
      expect(
        setAxisSide(createTestDraft(), AXIS_ID, "start", []).axes[0].sides,
      ).toEqual({ start: [], end: [ORIENTATION_B] });
    });
  });

  describe("given a compass axis", () => {
    it("keeps the whole list in its order", () => {
      expect(
        setAxisSide(createEmptyAxisDraft("compass_x"), AXIS_ID, "start", [
          ORIENTATION_B,
          ORIENTATION_A,
        ]).axes[0].sides.start,
      ).toEqual([ORIENTATION_B, ORIENTATION_A]);
    });
  });

  describe("given a kind the table does not know", () => {
    it("keeps any number", () => {
      expect(
        setAxisSide(createEmptyAxisDraft("radar"), AXIS_ID, "end", [
          ORIENTATION_A,
          ORIENTATION_B,
        ]).axes[0].sides.end,
      ).toEqual([ORIENTATION_A, ORIENTATION_B]);
    });
  });

  describe("given orientations the end may not take", () => {
    it("leaves out unknown ones, repeats and the other end's", () => {
      expect(
        setAxisSide(createTestDraft(), AXIS_ID, "start", [
          "unknown",
          ORIENTATION_B,
          ORIENTATION_A,
          ORIENTATION_A,
        ]).axes[0].sides,
      ).toEqual({ start: [ORIENTATION_A], end: [ORIENTATION_B] });
    });
  });

  describe("given another axis", () => {
    it("changes nothing", () => {
      expect(setAxisSide(createTestDraft(), "x", "start", [])).toEqual(
        createTestDraft(),
      );
    });
  });
});
