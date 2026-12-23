import { FLIGHT_RISE } from "../PointThrow.constants";

type Box = Pick<DOMRect, "left" | "top" | "width" | "height">;

const getCentre = (box: Box, origin: Box) => ({
  x: box.left + box.width / 2 - origin.left,
  y: box.top + box.height / 2 - origin.top,
});

// The way of a thrown point inside a layer at `origin`: from the centre of
// one box, over the straight line, to the centre of the other, where it
// vanishes.
export const getFlight = (from: Box, to: Box, origin: Box): Keyframe[] => {
  const start = getCentre(from, origin);
  const end = getCentre(to, origin);
  const middle = {
    x: (start.x + end.x) / 2,
    y: Math.min(start.y, end.y) + Math.abs(start.y - end.y) / 2 - FLIGHT_RISE,
  };

  return [
    { translate: `${start.x}px ${start.y}px`, scale: 0.6, opacity: 1 },
    { translate: `${middle.x}px ${middle.y}px`, scale: 1, opacity: 1 },
    { translate: `${end.x}px ${end.y}px`, scale: 0.6, opacity: 0 },
  ];
};
