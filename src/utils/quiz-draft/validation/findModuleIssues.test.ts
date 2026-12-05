import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findModuleIssues } from "./findModuleIssues";

const header = () => createTestDraft().resultModules[0];
const withType = (
  type: string,
  orientationIds: string[],
  axisIds: string[],
) => ({
  ...header(),
  type,
  orientationIds,
  axisIds,
});

describe("findModuleIssues()", () => {
  describe("given a header with orientations", () => {
    it("finds nothing", () => {
      expect(findModuleIssues(header())).toEqual([]);
    });
  });

  describe("given a header without orientations", () => {
    it("lists header.orientations", () => {
      expect(findModuleIssues(withType("header", [], []))).toEqual([
        {
          code: "header.orientations",
          tab: "results",
          entityId: MODULE_ID,
          blocking: true,
        },
      ]);
    });
  });

  describe("given modules without what their type needs", () => {
    it("lists module.references for each", () => {
      for (const [type, axisIds] of [
        ["horizontal_bar", []],
        ["archetype", []],
        ["traits", []],
        ["single_axis", []],
        ["double_axis", []],
        ["multi_axis", []],
        ["nolan_chart", [AXIS_ID]],
      ] as const) {
        expect(
          findModuleIssues(withType(type, [], [...axisIds])).map(
            ({ code }) => code,
          ),
        ).toEqual(["module.references"]);
      }
    });
  });

  describe("given a compass with its X and Y axes", () => {
    it("finds nothing", () => {
      expect(
        findModuleIssues(
          withType("nolan_chart", [], [AXIS_ID, `${AXIS_ID.slice(0, -1)}2`]),
        ),
      ).toEqual([]);
    });
  });

  describe("given a type no table knows", () => {
    it("finds nothing", () => {
      expect(findModuleIssues(withType("future", [], []))).toEqual([]);
    });
  });
});
