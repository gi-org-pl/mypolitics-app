import { SWIPE_LIGHT_MARGIN } from "@/constants/survey-swipe-glass";
import type { SwipeFrame, SwipePoint, SwipeRest } from "@/types/survey-swipe";
import { clamp } from "@/utils/number/clamp";

const toPercent = (way: number, length: number) =>
  Math.round(
    clamp((way / length) * 100, SWIPE_LIGHT_MARGIN, 100 - SWIPE_LIGHT_MARGIN),
  );

// Where on the edge of the card its light falls (%): on the side the card goes
// to, level with the finger. Whole numbers of a place on the card, not on the
// screen: they hardly change on the way, so the edge is hardly ever painted
// again.
export const getSwipeLight = (
  rest: SwipeRest,
  { x, y, direction, finger }: SwipeFrame,
): SwipePoint => {
  const isSideways = direction === "left" || direction === "right";
  const end = direction === "right" || direction === "down" ? 100 : 0;

  return isSideways
    ? { x: end, y: toPercent(finger.y - rest.y - y, rest.height) }
    : { x: toPercent(finger.x - rest.x - x, rest.width), y: end };
};
