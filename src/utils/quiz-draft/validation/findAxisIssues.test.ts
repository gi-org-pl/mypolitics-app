import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findAxisIssues } from "./findAxisIssues";

const axis = () => createTestDraft().axes[0];
const ISSUE = {
  code: "axis.side",
  tab: "basics",
  entityId: AXIS_ID,
  blocking: true,
};

describe("findAxisIssues()", () => {
  describe("given a regular axis with one orientation at each end", () => {
    it("finds nothing", () => {
      expect(findAxisIssues(axis())).toEqual([]);
    });
  });

  describe("given an empty end", () => {
    it("lists axis.side", () => {
      const each = axis();

      each.sides.end = [];

      expect(findAxisIssues(each)).toEqual([ISSUE]);
    });
  });

  describe("given a regular axis with two orientations at an end", () => {
    it("lists axis.side", () => {
      const each = axis();

      each.sides.start = [ORIENTATION_A, ORIENTATION_B];

      expect(findAxisIssues(each)).toEqual([ISSUE]);
    });
  });

  describe("given a compass axis with a stack at an end", () => {
    it("finds nothing", () => {
      const each = { ...axis(), kind: "compass_x" };

      each.sides = {
        start: [ORIENTATION_A, "orientation-c"],
        end: [ORIENTATION_B],
      };

      expect(findAxisIssues(each)).toEqual([]);
    });
  });

  describe("given an orientation that is on a compass axis twice", () => {
    it.each([
      ["at both ends", [ORIENTATION_A, ORIENTATION_B], [ORIENTATION_A]],
      ["at one end", [ORIENTATION_A, ORIENTATION_A], [ORIENTATION_B]],
    ])("lists axis.side when it is %s", (_, start, end) => {
      expect(
        findAxisIssues({ ...axis(), kind: "compass_x", sides: { start, end } }),
      ).toEqual([ISSUE]);
    });
  });
});
