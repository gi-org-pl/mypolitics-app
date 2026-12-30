import type { SwipeDirection, SwipePoint } from "@/types/survey-swipe";

// How far a point has gone towards a side: negative on the other side.
export const getSwipeReach = (
  { x, y }: SwipePoint,
  direction: SwipeDirection,
): number => ({ right: x, left: -x, up: -y, down: y })[direction];
