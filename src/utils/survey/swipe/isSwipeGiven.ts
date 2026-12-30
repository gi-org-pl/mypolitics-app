import { SWIPE_FLICK_MIN_PX, SWIPE_FLICK_MS } from "@/constants/survey-swipe";
import type { SwipeAxis, SwipePoint } from "@/types/survey-swipe";

import { getSwipeDirection } from "./getSwipeDirection";
import { getSwipeReach } from "./getSwipeReach";

interface SwipeRelease {
  offset: SwipePoint;
  velocity: SwipePoint; // px/s
  axis: SwipeAxis;
  threshold: number; // px
}

// Whether a card let go of gives its answer: the way it has gone and the way
// its speed would still take it reach the threshold together. So a quick
// flick is enough, and a card thrown back towards the middle gives nothing.
export const isSwipeGiven = ({
  offset,
  velocity,
  axis,
  threshold,
}: SwipeRelease): boolean => {
  const direction = getSwipeDirection(offset, axis);
  const reach = getSwipeReach(offset, direction);
  const thrown =
    (getSwipeReach(velocity, direction) / 1000) * SWIPE_FLICK_MS[axis];

  return reach >= SWIPE_FLICK_MIN_PX[axis] && reach + thrown >= threshold;
};
