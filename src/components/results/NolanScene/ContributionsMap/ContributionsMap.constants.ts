import type { CompassMapQuadrants } from "@/components/shared/CompassMap/CompassMap.types";
import type { CompassPlanePoint } from "@/types/results";

// The size of the square the zoomed map is drawn in; a coordinate of the
// drawing is a percentage of the map's side.
export const WINDOW_VIEW_SIZE = 100;

// How far in from each side of the drawing the edge of the zoom window
// lies, so that the dot of a result at the window's edge - at an extreme of
// the map - is drawn whole, not cut by the rounded frame.
export const WINDOW_INSET = 7;

// How far beyond the drawing the quadrants and the axis lines reach, so that
// they always fill it.
export const BEYOND_THE_DRAWING = 1000;

// The corner of the drawing each quadrant reaches out to from the centre of
// the compass, in the order they are drawn.
export const QUADRANT_CORNERS: [
  keyof CompassMapQuadrants,
  CompassPlanePoint,
][] = [
  ["topLeft", { x: -BEYOND_THE_DRAWING, y: -BEYOND_THE_DRAWING }],
  ["topRight", { x: BEYOND_THE_DRAWING, y: -BEYOND_THE_DRAWING }],
  ["bottomLeft", { x: -BEYOND_THE_DRAWING, y: BEYOND_THE_DRAWING }],
  ["bottomRight", { x: BEYOND_THE_DRAWING, y: BEYOND_THE_DRAWING }],
];

// The fill of a quadrant whose colour is not set or cannot be used, and how
// strong a quadrant's tint is.
export const QUADRANT_FALLBACK_FILL = "var(--gi-dark-gray)";
export const QUADRANT_OPACITY = 0.1;

// Where an arrow ends at the dot (within this distance, in percentages of
// the map's side), its head stops this far before the dot's centre; where
// the next arrow starts, a little before it.
export const AT_DOT_DISTANCE = 4;
export const DOT_GAP = 4.5;
export const JUNCTION_GAP = 1.2;

// How far a number sits beside the middle of its arrow.
export const BADGE_OFFSET = 5;
