import { SWIPE_THROW_FILL, SWIPE_THROW_SPEED } from "@/constants/survey-swipe";
import type { SwipeAxis, SwipePoint } from "@/types/survey-swipe";

import { getSwipeDirection } from "./getSwipeDirection";
import { getSwipeFill } from "./getSwipeFill";
import { getSwipeReach } from "./getSwipeReach";

interface SwipeRelease {
  offset: SwipePoint;
  velocity: SwipePoint; // px/s
  axis: SwipeAxis;
  threshold: number; // px
}

// Whether a card let go of gives its answer: always when the answer is full,
// however the finger moves. Short of that only a card thrown to the side gives
// it, and the answer fills up on its way out.
export const isSwipeGiven = ({
  offset,
  velocity,
  axis,
  threshold,
}: SwipeRelease): boolean => {
  const direction = getSwipeDirection(offset, axis);
  const fill = getSwipeFill(offset, direction, threshold);
  const isThrown =
    fill >= SWIPE_THROW_FILL[axis] &&
    getSwipeReach(velocity, direction) >= SWIPE_THROW_SPEED;

  return fill === 1 || isThrown;
};
