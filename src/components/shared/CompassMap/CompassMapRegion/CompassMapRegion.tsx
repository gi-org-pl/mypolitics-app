import { MAP_CLIP_CLASS_NAME } from "../CompassMap.constants";
import type { CompassMapPoint } from "../CompassMap.types";
import {
  REGION_CLASS_NAME,
  REGION_VIEW_SIZE,
} from "./CompassMapRegion.constants";
import { getRegionPath } from "./utils/getRegionPath";

interface CompassMapRegionProps {
  region: readonly CompassMapPoint[];
}

// The uncertainty region around the taker's dot, in place of the fixed halo:
// one smooth closed shape through the points of the region, filled like the
// halo. It is stretched over the map like the trail, so it is written in
// percentages of the map's side, and clipped to the map like the halo. It is
// decorative - the description of the map covers the result. Nothing is
// drawn for fewer than 3 points.
export const CompassMapRegion = ({ region }: CompassMapRegionProps) => {
  const path = getRegionPath(region);

  if (!path) return null;

  return (
    <div aria-hidden="true" className={MAP_CLIP_CLASS_NAME}>
      <svg
        viewBox={`0 0 ${REGION_VIEW_SIZE} ${REGION_VIEW_SIZE}`}
        preserveAspectRatio="none"
        className={REGION_CLASS_NAME}
      >
        <path data-testid="nolan-chart-region" d={path} />
      </svg>
    </div>
  );
};
