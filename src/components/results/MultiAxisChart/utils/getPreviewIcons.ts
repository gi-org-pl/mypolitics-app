import type { Orientation } from "@/types/orientation";

import type { AxisPair } from "../MultiAxisChart.types";

// The poles of one side that have something to draw: an avatar or an image.
export const getPreviewIcons = (
  axes: AxisPair[],
  side: "start" | "end",
): Orientation[] =>
  axes
    .map((axis) => axis[side]?.orientation)
    .filter((orientation) => orientation?.avatar || orientation?.imageUrl);
