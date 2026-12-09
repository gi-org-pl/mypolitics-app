import type { Orientation } from "@/types/orientation";

import type { CompassMapPoint, MapLayer } from "../CompassMap.types";

export interface OrientationMarkerProps {
  orientation?: Orientation;
  position: CompassMapPoint; // the true point: the halo stands here
  markerPosition?: CompassMapPoint; // where the image is drawn on its own layer. Absent = the true point
  layer?: MapLayer; // both = the halo with the image in it. Default both
  hasHalo?: boolean; // false when the map draws the region of this side in place of its halo
}
