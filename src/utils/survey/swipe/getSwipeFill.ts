import type { SwipeDirection, SwipePoint } from "@/types/survey-swipe";

import { getSwipeReach } from "./getSwipeReach";

// How much of the way to an answer the card has gone (0-1), which is how much
// of the answer is filled. At 1 letting go gives the answer, and not before:
// the filling and the giving are one measure.
export const getSwipeFill = (
  offset: SwipePoint,
  direction: SwipeDirection,
  threshold: number, // px
): number =>
  Math.min(Math.max(getSwipeReach(offset, direction) / threshold, 0), 1);
