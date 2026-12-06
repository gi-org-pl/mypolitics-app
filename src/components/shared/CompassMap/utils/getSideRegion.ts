import { getSafeColor } from "@/utils/color/getSafeColor";

import {
  MIN_REGION_POINTS,
  OTHER_REGION_FALLBACK_COLOR,
} from "../CompassMap.constants";
import type { CompassMapOther, CompassMapPoint } from "../CompassMap.types";

export interface SideRegion {
  region: CompassMapPoint[];
  color: string; // a CSS colour
}

// The region the map draws for another side of a comparison, in the side's
// colour, or nothing when the side has no region of at least 3 points - it
// then keeps its halo. A colour that does not pass the colour check gives
// way to a neutral grey.
export const getSideRegion = ({
  orientation,
  region,
}: CompassMapOther): SideRegion | null =>
  region && region.length >= MIN_REGION_POINTS
    ? {
        region,
        color: getSafeColor(orientation?.color) ?? OTHER_REGION_FALLBACK_COLOR,
      }
    : null;
