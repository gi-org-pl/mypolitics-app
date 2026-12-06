import { MAP_CLIP_CLASS_NAME } from "../CompassMap.constants";
import { REGION_VIEW_SIZE } from "./CompassMapRegion.constants";
import type { CompassMapRegionProps } from "./CompassMapRegion.types";
import { getRegionLook } from "./utils/getRegionLook";
import { getRegionPath } from "./utils/getRegionPath";

// An uncertainty region in place of a fixed halo: one smooth closed shape
// through the points of the region. The taker's alone is filled like the
// halo; beside the regions of others it is lighter and outlined, and the
// region of another person is a light fill and a thin outline in their
// colour (`getRegionLook`), so that several overlapping regions stay
// readable. It is stretched over the map like the trail, so it is written in
// percentages of the map's side, and clipped to the map like the halo. It is
// decorative - the description of the map covers the result. Nothing is
// drawn for fewer than 3 points.
export const CompassMapRegion = ({
  region,
  color,
  isOutlined = false,
}: CompassMapRegionProps) => {
  const path = getRegionPath(region);

  if (!path) return null;

  const look = getRegionLook(color, isOutlined);

  return (
    <div aria-hidden="true" className={MAP_CLIP_CLASS_NAME}>
      <svg
        viewBox={`0 0 ${REGION_VIEW_SIZE} ${REGION_VIEW_SIZE}`}
        preserveAspectRatio="none"
        className={look.className}
      >
        <path
          data-testid={look.testId}
          d={path}
          {...look.path}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
