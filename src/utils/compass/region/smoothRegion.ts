import {
  COMPASS_MAP_SQUARE,
  COMPASS_REGION_DIRECTIONS,
  COMPASS_REGION_SMOOTHING_WINDOW,
} from "@/constants/results";
import type { PlanePoint } from "@/types/compass";
import { getPolygonCentroid } from "@/utils/compass/geometry/getPolygonCentroid";
import { getRayDistance } from "@/utils/compass/geometry/getRayDistance";

// A convex polygon as a fixed number of points around its centre, with its
// sharp corners eased: the polygon's radius from the centre of its area is
// taken in evenly spaced directions, each radius is averaged with its
// neighbours (a circular window), and the points are put back at those radii
// - never beyond the edge of the map, which averaging could otherwise cross
// where the polygon runs along it.
// The map draws a smooth closed curve through them. The number of points is
// always the same, so two regions can be told apart point by point. Fewer
// than 3 points stay as they are.
export const smoothRegion = (
  polygon: readonly PlanePoint[],
  directions = COMPASS_REGION_DIRECTIONS,
  window = COMPASS_REGION_SMOOTHING_WINDOW,
): PlanePoint[] => {
  const centre = getPolygonCentroid(polygon);

  if (!centre || polygon.length < 3) return [...polygon];

  const angles = Array.from(
    { length: directions },
    (_, index) => (2 * Math.PI * index) / directions,
  );
  const radii = angles.map((angle) => getRayDistance(polygon, centre, angle));
  const reach = Math.floor(window / 2);

  return angles.map((angle, index) => {
    let sum = 0;

    for (let offset = -reach; offset <= reach; offset += 1) {
      sum += radii[(index + offset + directions) % directions];
    }

    const radius = Math.min(
      sum / (2 * reach + 1),
      getRayDistance(COMPASS_MAP_SQUARE, centre, angle),
    );

    return {
      x: centre.x + radius * Math.cos(angle),
      y: centre.y + radius * Math.sin(angle),
    };
  });
};
