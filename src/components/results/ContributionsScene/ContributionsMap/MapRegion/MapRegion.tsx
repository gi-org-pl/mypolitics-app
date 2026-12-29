import { getClosedCurvePath } from "@/utils/compass/geometry/getClosedCurvePath";

import { toWindowPoint } from "../utils/toWindowPoint";
import type { MapRegionProps } from "./MapRegion.types";

// The uncertainty region of the result on the zoomed map, inside its SVG:
// the same smooth shape as on the module's map, filled like the halo, placed
// by the zoom window. Nothing for fewer than 3 points.
export const MapRegion = ({ region, zoomWindow }: MapRegionProps) => {
  const path = getClosedCurvePath(
    region.map((point) => toWindowPoint(point, zoomWindow)),
  );

  return path ? (
    <path
      data-testid="contributions-region"
      d={path}
      className="fill-gi-primary/25"
    />
  ) : null;
};
