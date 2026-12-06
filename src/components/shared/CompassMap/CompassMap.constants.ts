import { MOVE_CLASS_NAME } from "@/constants/motion";
import type { NolanQuadrantKey } from "@/types/results";

export const QUADRANT_KEYS: NolanQuadrantKey[] = [
  "topLeft",
  "topRight",
  "bottomLeft",
  "bottomRight",
];

// A region with fewer points than this is not a shape: the halo is drawn.
export const MIN_REGION_POINTS = 3;

// The colour of the region of another side that has no usable colour of its
// own.
export const OTHER_REGION_FALLBACK_COLOR = "var(--gi-dark-gray)";

export const MAP_CLIP_CLASS_NAME =
  "pointer-events-none absolute inset-0 overflow-hidden rounded-xl";
export const MAP_POINT_CLASS_NAME = `absolute top-(--nolan-y) left-(--nolan-x) -translate-1/2 rounded-full ${MOVE_CLASS_NAME}`;

// How far apart the dot and the marks of a comparison are drawn at least, in
// shares of the map: about 30 px on the map of a module.
export const MAP_MARKER_DISTANCE = 0.11;

// How far inside the edges of the map the marker layout keeps a mark, in
// shares of the map: half a mark.
export const MAP_MARKER_INSET = 0.05;
