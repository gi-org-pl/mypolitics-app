import type { CompassPlanePoint } from "@/types/results";

// The head of an arrow in units of the drawing (percentages of the map's
// side): its length along the arrow and its half width.
const HEAD_LENGTH = 4;
const HEAD_HALF_WIDTH = 2.4;

export interface ArrowShape {
  line: [CompassPlanePoint, CompassPlanePoint]; // from the start to the base of the head
  head: CompassPlanePoint[]; // the tip, then the two back corners
}

const format = (value: number): number => Number(value.toFixed(2));

// An arrow from one point of the drawing to another, its tip moved back by
// `gap` along the arrow: at the dot, so that the head is not hidden under
// it, and where the next arrow starts, so that the two never touch. An arrow
// too short for its head is drawn as a head alone.
export const getArrowShape = (
  from: CompassPlanePoint,
  to: CompassPlanePoint,
  gap = 0,
): ArrowShape => {
  const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const along = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
  const across = { x: -along.y, y: along.x };
  const tipDistance = Math.max(HEAD_LENGTH, length - gap);
  const tip = {
    x: from.x + along.x * tipDistance,
    y: from.y + along.y * tipDistance,
  };
  const base = {
    x: tip.x - along.x * HEAD_LENGTH,
    y: tip.y - along.y * HEAD_LENGTH,
  };
  const corner = (side: number) => ({
    x: format(base.x + across.x * HEAD_HALF_WIDTH * side),
    y: format(base.y + across.y * HEAD_HALF_WIDTH * side),
  });

  return {
    line: [
      { x: format(from.x), y: format(from.y) },
      { x: format(base.x), y: format(base.y) },
    ],
    head: [{ x: format(tip.x), y: format(tip.y) }, corner(1), corner(-1)],
  };
};
