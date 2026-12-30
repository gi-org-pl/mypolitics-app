import type {
  SwipeAxis,
  SwipeDirection,
  SwipePoint,
} from "@/types/survey-swipe";

export const getSwipeDirection = (
  { x, y }: SwipePoint,
  axis: SwipeAxis,
): SwipeDirection => {
  if (axis === "x") return x < 0 ? "left" : "right";

  return y < 0 ? "up" : "down";
};
