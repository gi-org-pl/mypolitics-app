import type { CompassMapPoint } from "../CompassMap.types";

export interface CompassMapRegionProps {
  region: readonly CompassMapPoint[]; // the region in compass units, as the map is given it
}
