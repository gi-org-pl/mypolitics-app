import type { CompassPlanePoint, CompassZoomWindow } from "@/types/results";

// The size of the square the zoomed map is drawn in; a coordinate of the
// drawing is a percentage of the map's side.
export const WINDOW_VIEW_SIZE = 100;

// Where a point of the compass lies on the zoomed map, in percentages of its
// side: x from the left edge, y from the top edge (the compass's y points
// up). A point outside the window lies below 0 or above 100.
export const toWindowPoint = (
  { x, y }: CompassPlanePoint,
  { centre, half }: CompassZoomWindow,
): CompassPlanePoint => ({
  x: ((x - (centre.x - half)) / (2 * half)) * WINDOW_VIEW_SIZE,
  y: ((centre.y + half - y) / (2 * half)) * WINDOW_VIEW_SIZE,
});
