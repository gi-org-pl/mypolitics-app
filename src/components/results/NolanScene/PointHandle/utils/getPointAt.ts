import type { CompassPlanePoint } from "@/types/results";

// The place on the map under a point of the screen: the inverse of
// `getMapPoint`, on a map drawn at `box`.
export const getPointAt = (
  { clientX, clientY }: { clientX: number; clientY: number },
  box: Pick<DOMRect, "left" | "top" | "width" | "height">,
): CompassPlanePoint => ({
  x: ((clientX - box.left) / box.width) * 2 - 1,
  y: 1 - ((clientY - box.top) / box.height) * 2,
});
