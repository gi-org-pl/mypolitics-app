import { FADE_IN_CLASS_NAME } from "@/constants/motion";

// The region is drawn in a square of this size and stretched over the map,
// so a coordinate of its outline is a percentage of the map's side.
export const REGION_VIEW_SIZE = 100;

// The taker's region alone on the map: the colour of today's halo (the dot's
// colour at 25%), no outline, faded in when it appears and never animated
// under reduced motion.
export const REGION_CLASS_NAME = `size-full fill-gi-primary/25 ${FADE_IN_CLASS_NAME}`;

// The taker's region beside the regions of others: a lighter fill and a thin
// outline, so that up to six regions laid over one another stay readable.
export const REGION_OUTLINED_CLASS_NAME = `size-full fill-gi-primary/15 stroke-gi-primary ${FADE_IN_CLASS_NAME}`;

// The region of another person of a comparison: their colour as a light fill
// and as a thin outline.
export const OTHER_REGION_CLASS_NAME = `size-full ${FADE_IN_CLASS_NAME}`;
export const OTHER_REGION_FILL_OPACITY = 0.12;
export const OTHER_REGION_STROKE_OPACITY = 0.9;

// The width of an outline, in pixels whatever the size of the map.
export const REGION_OUTLINE_WIDTH = 1.5;
