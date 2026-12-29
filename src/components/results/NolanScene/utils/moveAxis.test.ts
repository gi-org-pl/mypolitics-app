import { describe, expect, it } from "vitest";

import { SCENE_COMPASS } from "@/utils/module-scene/sceneModules.fixtures";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";

import { moveAxis } from "./moveAxis";

describe("moveAxis", () => {
  it("moves the percents of an axis and keeps everything else of it", () => {
    const { horizontal } = toNolanChartProps(SCENE_COMPASS);
    const moved = moveAxis(horizontal, 0);

    expect(getAxisValues(moved)).toEqual({ start: 48.5, end: 48.5 });
    expect(moved.name).toBe(horizontal.name);
    expect(moved.start.entry.orientation).toBe(
      horizontal.start.entry.orientation,
    );
  });
});
