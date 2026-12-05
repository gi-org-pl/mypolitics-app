import { MIN_REGION_POINTS } from "../../CompassMap.constants";
import type { CompassMapPoint } from "../../CompassMap.types";
import { getMapPoint } from "../../utils/getMapPoint";
import { REGION_VIEW_SIZE } from "../CompassMapRegion.constants";

const COORDINATE_DECIMALS = 2;
// How far a handle leaves its point, as a share of the line between the
// point's two neighbours: a closed Catmull-Rom curve written as cubic
// Beziers.
const HANDLE_SHARE = 1 / 6;

const toViewPoint = (point: CompassMapPoint): CompassMapPoint => {
  const { x, y } = getMapPoint(point);

  return { x: x * REGION_VIEW_SIZE, y: y * REGION_VIEW_SIZE };
};

const format = ({ x, y }: CompassMapPoint): string =>
  `${Number(x.toFixed(COORDINATE_DECIMALS))} ${Number(y.toFixed(COORDINATE_DECIMALS))}`;

// The outline of a region as one closed path for a square of
// `REGION_VIEW_SIZE`: a smooth curve (closed Catmull-Rom) through every point,
// in the order given, each point placed with the mapping the dot uses.
// Nothing for fewer than 3 points.
export const getRegionPath = (points: readonly CompassMapPoint[]): string => {
  if (points.length < MIN_REGION_POINTS) return "";

  const places = points.map(toViewPoint);
  const count = places.length;
  const at = (index: number) => places[(index + count) % count];

  const curves = places.map((start, index) => {
    const before = at(index - 1);
    const end = at(index + 1);
    const after = at(index + 2);
    const first = {
      x: start.x + (end.x - before.x) * HANDLE_SHARE,
      y: start.y + (end.y - before.y) * HANDLE_SHARE,
    };
    const second = {
      x: end.x - (after.x - start.x) * HANDLE_SHARE,
      y: end.y - (after.y - start.y) * HANDLE_SHARE,
    };

    return `C${format(first)} ${format(second)} ${format(end)}`;
  });

  return `M${format(places[0])}${curves.join("")}Z`;
};
