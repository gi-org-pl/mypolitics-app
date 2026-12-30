import { SWIPE_CROSS_SHARE } from "@/constants/survey-swipe";
import type { SwipeDirection, SwipePoint } from "@/types/survey-swipe";
import { clamp } from "@/utils/number/clamp";

import { getSwipeReach } from "./getSwipeReach";

// Near the middle a pixel across would turn the way of the finger around.
const LEAST_REACH_PX = 40;

// How slanted the way of the finger to a side is: 0 straight at it, 1 as far
// down (or right) as towards it, -1 as far up (or left). The card takes only
// a share of the way across, so the finger has gone further than the card.
export const getSwipeTilt = (
  offset: SwipePoint,
  direction: SwipeDirection,
): number => {
  const across =
    direction === "left" || direction === "right" ? offset.y : offset.x;
  const reach = Math.max(getSwipeReach(offset, direction), LEAST_REACH_PX);

  return clamp(across / SWIPE_CROSS_SHARE / reach, -1, 1);
};
