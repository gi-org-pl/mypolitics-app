import type { SVGProps } from "react";

import {
  OTHER_REGION_CLASS_NAME,
  OTHER_REGION_FILL_OPACITY,
  OTHER_REGION_STROKE_OPACITY,
  REGION_CLASS_NAME,
  REGION_OUTLINE_WIDTH,
  REGION_OUTLINED_CLASS_NAME,
} from "../CompassMapRegion.constants";

export interface RegionLook {
  className: string; // of the drawing
  testId: string;
  path: Pick<
    SVGProps<SVGPathElement>,
    "fill" | "fillOpacity" | "stroke" | "strokeOpacity" | "strokeWidth"
  >;
}

// How a region is drawn: the taker's alone like the halo, the taker's beside
// others lighter and outlined, another person's as a light fill and a thin
// outline in their colour.
export const getRegionLook = (
  color: string | undefined,
  isOutlined: boolean,
): RegionLook => {
  if (color !== undefined) {
    return {
      className: OTHER_REGION_CLASS_NAME,
      testId: "nolan-chart-comparison-region",
      path: {
        fill: color,
        fillOpacity: OTHER_REGION_FILL_OPACITY,
        stroke: color,
        strokeOpacity: OTHER_REGION_STROKE_OPACITY,
        strokeWidth: REGION_OUTLINE_WIDTH,
      },
    };
  }

  return isOutlined
    ? {
        className: REGION_OUTLINED_CLASS_NAME,
        testId: "nolan-chart-region",
        path: { strokeWidth: REGION_OUTLINE_WIDTH },
      }
    : { className: REGION_CLASS_NAME, testId: "nolan-chart-region", path: {} };
};
