import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { CompassMapPosition } from "@/components/shared/CompassMap/CompassMap.types";
import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import type { NolanQuadrantKey } from "@/types/results";

// The quadrants in the order the dot visits them, which is also the order
// of the grid: top row first.
export const QUADRANT_ORDER: NolanQuadrantKey[] = [
  "topLeft",
  "topRight",
  "bottomLeft",
  "bottomRight",
];

// Where the dot stands in each quadrant: far enough from the middle for the
// quadrant to be filled.
export const QUADRANT_POSITIONS: Record<NolanQuadrantKey, CompassMapPosition> =
  {
    topLeft: { x: -0.5, y: 0.5, level: "moderate", quadrant: "topLeft" },
    topRight: { x: 0.5, y: 0.5, level: "moderate", quadrant: "topRight" },
    bottomLeft: { x: -0.5, y: -0.5, level: "moderate", quadrant: "bottomLeft" },
    bottomRight: {
      x: 0.5,
      y: -0.5,
      level: "moderate",
      quadrant: "bottomRight",
    },
  };

export const ILLUSTRATION_QUADRANTS = {
  topLeft: { color: PLACEHOLDER_ORIENTATIONS.red.color },
  topRight: { color: PLACEHOLDER_ORIENTATIONS.blue.color },
  bottomLeft: { color: PLACEHOLDER_ORIENTATIONS.green.color },
  bottomRight: { color: PLACEHOLDER_ORIENTATIONS.purple.color },
};

// The name of each quadrant, for the control that sends the dot there.
export const QUADRANT_NAMES: Record<NolanQuadrantKey, MessageDescriptor> = {
  topLeft: msg`Lewa górna ćwiartka`,
  topRight: msg`Prawa górna ćwiartka`,
  bottomLeft: msg`Lewa dolna ćwiartka`,
  bottomRight: msg`Prawa dolna ćwiartka`,
};
