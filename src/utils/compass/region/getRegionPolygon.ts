import {
  COMPASS_REGION_COVERAGE,
  COMPASS_REGION_DIRECTIONS,
  COMPASS_REGION_LEVEL_STEP,
} from "@/constants/results";
import type { PlanePoint } from "@/types/compass";
import { clipToHalfPlane } from "@/utils/compass/geometry/clipToHalfPlane";
import { isInsideConvexPolygon } from "@/utils/compass/geometry/isInsideConvexPolygon";

// The whole map, counter-clockwise with y up.
const MAP_SQUARE: PlanePoint[] = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
];
const HIGHEST_LEVEL = 1;

// The polygon that holds a share of the points: for each of a fixed number
// of directions, the line at the same per-direction quantile of the points'
// projections, and the polygon is what lies within all of those lines and
// within the map. The quantile starts at the share and rises step by step
// until the polygon holds at least that share of the points (a per-direction
// quantile alone holds fewer). The directions never depend on the points, so
// one result's polygon can be compared with another's direction by direction.
// Fewer than 3 points give no polygon.
export const getRegionPolygon = (
  points: readonly PlanePoint[],
  coverage = COMPASS_REGION_COVERAGE,
): PlanePoint[] => {
  if (points.length < 3) return [];

  const projections = Array.from(
    { length: COMPASS_REGION_DIRECTIONS },
    (_, index) => {
      const angle = (2 * Math.PI * index) / COMPASS_REGION_DIRECTIONS;
      const direction = { x: Math.cos(angle), y: Math.sin(angle) };
      const sorted = points
        .map(({ x, y }) => direction.x * x + direction.y * y)
        .sort((first, second) => first - second);

      return { direction, sorted };
    },
  );
  const build = (level: number): PlanePoint[] =>
    projections.reduce(
      (polygon, { direction, sorted }) =>
        clipToHalfPlane(
          polygon,
          direction,
          sorted[
            Math.min(sorted.length - 1, Math.floor(level * (sorted.length - 1)))
          ],
        ),
      MAP_SQUARE,
    );
  const holds = (polygon: readonly PlanePoint[]): boolean =>
    points.filter((point) => isInsideConvexPolygon(polygon, point)).length >=
    coverage * points.length;

  let level = coverage;
  let polygon = build(level);

  while (!holds(polygon) && level < HIGHEST_LEVEL) {
    level = Math.min(HIGHEST_LEVEL, level + COMPASS_REGION_LEVEL_STEP);
    polygon = build(level);
  }

  return polygon;
};
