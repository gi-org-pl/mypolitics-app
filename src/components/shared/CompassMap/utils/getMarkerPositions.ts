import { layoutMapMarkers } from "@/utils/comparison/markers/layoutMapMarkers";
import { getMapPoint } from "@/utils/results/compass/getMapPoint";
import { MAP_MARKER_DISTANCE, MAP_MARKER_INSET } from "../CompassMap.constants";
import type { CompassMapPoint } from "../CompassMap.types";

// Where the marks of points are drawn so that none covers another: the
// marker layout of a map, in shares of the map - which is square, so one
// share is as long across as down - kept inside the inset. The halos stay on
// the true points. The marks come back in the order of the points, as
// positions of the map (-1 to 1).
export const getMarkerPositions = (
  points: readonly CompassMapPoint[],
): CompassMapPoint[] =>
  layoutMapMarkers(points.map(getMapPoint), {
    minDistance: MAP_MARKER_DISTANCE,
    bounds: {
      left: MAP_MARKER_INSET,
      top: MAP_MARKER_INSET,
      right: 1 - MAP_MARKER_INSET,
      bottom: 1 - MAP_MARKER_INSET,
    },
  }).map(({ x, y }) => ({ x: x * 2 - 1, y: 1 - y * 2 }));
