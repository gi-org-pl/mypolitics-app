import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findModuleIssues } from "./findModuleIssues";

const SECOND_AXIS = `${AXIS_ID.slice(0, -1)}2`;
const axis = (id: string, kind: string) => ({
  ...createTestDraft().axes[0],
  id,
  kind,
});
const AXES = [axis(AXIS_ID, "compass_x"), axis(SECOND_AXIS, "compass_y")];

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

describe("findModuleIssues(, AXES)", () => {
  describe("given a header with orientations", () => {
    it("finds nothing", () => {
      expect(findModuleIssues(header(), AXES)).toEqual([]);
    });
  });

  describe("given a header without orientations", () => {
    it("lists header.orientations", () => {
      expect(findModuleIssues(withType("header", [], []), AXES)).toEqual([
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
          findModuleIssues(withType(type, [], [...axisIds]), AXES).map(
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
          withType("nolan_chart", [], [AXIS_ID, SECOND_AXIS]),
          AXES,
        ),
      ).toEqual([]);
    });
  });

  describe("given a type no table knows", () => {
    it.each(["future", "constructor"])("finds nothing for %s", (type) => {
      expect(findModuleIssues(withType(type, [], []), AXES)).toEqual([]);
    });
  });
  describe("given a compass pointing at two axes that are not one horizontal and one vertical", () => {
    it("lists module.references", () => {
      const regular = [axis(AXIS_ID, "regular"), axis(SECOND_AXIS, "regular")];
      const module = withType("nolan_chart", [], [AXIS_ID, SECOND_AXIS]);

      expect(findModuleIssues(module, regular).map(({ code }) => code)).toEqual(
        ["module.references"],
      );
    });
  });
});
