import { SWIPE_EDGE_TOLERANCE_PX } from "@/constants/survey-swipe";
import type { SwipeDirection } from "@/types/survey-swipe";

// Whether a vertical drag moves the card rather than the page: the edge of
// the card the page would scroll to is already in sight. A card higher than
// the screen is scrolled to its end first, and swiped from there.
export const canSwipeVertically = (
  direction: SwipeDirection,
  { top, bottom }: Pick<DOMRect, "top" | "bottom">,
  screenHeight: number,
): boolean =>
  direction === "up"
    ? bottom <= screenHeight + SWIPE_EDGE_TOLERANCE_PX
    : top >= -SWIPE_EDGE_TOLERANCE_PX;
