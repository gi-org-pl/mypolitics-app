import { describe, expect, it } from "vitest";

import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { getModuleOrientationIds } from "./getModuleOrientationIds";

const AXES = [createSurveyAxis("economy", ["left"], ["right", "far-right"])];

describe("getModuleOrientationIds()", () => {
  it("gives the orientations a module lists, in its order", () => {
    expect(
      getModuleOrientationIds({ orientationIds: ["b", "a"], axisIds: [] }, []),
    ).toEqual(["b", "a"]);
  });

  it("gives both sides of the axes a module shows", () => {
    expect(
      getModuleOrientationIds(
        { orientationIds: [], axisIds: ["economy"] },
        AXES,
      ),
    ).toEqual(["left", "right", "far-right"]);
  });

  it("gives nothing for an axis the quiz does not have", () => {
    expect(
      getModuleOrientationIds({ orientationIds: [], axisIds: ["gone"] }, AXES),
    ).toEqual([]);
  });
});
