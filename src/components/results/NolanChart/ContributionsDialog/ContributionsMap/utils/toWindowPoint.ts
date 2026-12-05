import type { CompassPlanePoint, CompassZoomWindow } from "@/types/results";

import { WINDOW_INSET, WINDOW_VIEW_SIZE } from "../ContributionsMap.constants";

const SHOWN_SIZE = WINDOW_VIEW_SIZE - 2 * WINDOW_INSET;

// Where a point of the compass lies on the zoomed map, in percentages of its
// side: x from the left edge, y from the top edge (the compass's y points
// up). The window's edges lie `WINDOW_INSET` in from the drawing's, so a
// point on the window's edge is drawn whole; a point outside the window lies
// beyond them.
export const toWindowPoint = (
  { x, y }: CompassPlanePoint,
  { centre, half }: CompassZoomWindow,
): CompassPlanePoint => ({
  x: WINDOW_INSET + ((x - (centre.x - half)) / (2 * half)) * SHOWN_SIZE,
  y: WINDOW_INSET + ((centre.y + half - y) / (2 * half)) * SHOWN_SIZE,
});
