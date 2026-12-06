import type { PlanePoint } from "@/types/compass";

const COORDINATE_DECIMALS = 2;
// How far a handle leaves its point, as a share of the line between the
// point's two neighbours: a closed Catmull-Rom curve written as cubic
// Beziers.
const HANDLE_SHARE = 1 / 6;
const MIN_POINTS = 3;

const format = ({ x, y }: PlanePoint): string =>
  `${Number(x.toFixed(COORDINATE_DECIMALS))} ${Number(y.toFixed(COORDINATE_DECIMALS))}`;

// One smooth closed SVG path through points already in the units of the
// drawing, in the order given: a closed Catmull-Rom curve. Nothing for fewer
// than 3 points. The region of a compass position is drawn with it, on the
// map and on the zoomed map of the dialog.
export const getClosedCurvePath = (points: readonly PlanePoint[]): string => {
  if (points.length < MIN_POINTS) return "";

  const count = points.length;
  const at = (index: number) => points[(index + count) % count];

  const curves = points.map((start, index) => {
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

  return `M${format(points[0])}${curves.join("")}Z`;
};
