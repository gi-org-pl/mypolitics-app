import { FADE_IN_CLASS_NAME } from "@/constants/motion";

// The region is drawn in a square of this size and stretched over the map,
// so a coordinate of its outline is a percentage of the map's side.
export const REGION_VIEW_SIZE = 100;

// The region: the colour of today's halo (the dot's colour at 25%), no
// outline, faded in when it appears and never animated under reduced motion.
export const REGION_CLASS_NAME = `size-full fill-gi-primary/25 ${FADE_IN_CLASS_NAME}`;
