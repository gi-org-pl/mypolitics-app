import { MOTION_EASING } from "@/constants/motion";

// How a change of height eases: the motion token of the site. How long it
// takes depends on how far it goes (`getHeightChangeMs`), unless the place
// that draws the box sets a time of its own.
export const HEIGHT_CHANGE_EASING = MOTION_EASING;

// A change smaller than this is not a movement: the box simply has the new
// height.
export const HEIGHT_CHANGE_MIN_PX = 1;

// The properties that move a height of their own, as an animation names
// them. While something inside the box animates one of them - an explanation
// that opens, another box of this kind further down - the box follows that
// movement as it is, frame by frame, instead of animating it a second time
// and falling behind it.
export const HEIGHT_PROPERTIES = [
  "height",
  "minHeight",
  "maxHeight",
  "blockSize",
  "minBlockSize",
  "maxBlockSize",
  "gridTemplateRows",
];
