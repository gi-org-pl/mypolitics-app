import { SWIPE_SLOP_PX } from "@/constants/survey-swipe";
import type { SwipeAxis, SwipePoint } from "@/types/survey-swipe";

// The axis a finger has chosen, once it has gone far enough to tell. A drag
// keeps its axis to the end, so a slanted one never wavers between answers.
export const getSwipeAxis = ({ x, y }: SwipePoint): SwipeAxis | undefined => {
  if (Math.hypot(x, y) < SWIPE_SLOP_PX) return undefined;

  return Math.abs(x) > Math.abs(y) ? "x" : "y";
};
