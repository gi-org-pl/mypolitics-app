import {
  SWIPE_THRESHOLD_LIMITS_PX,
  SWIPE_THRESHOLD_SHARE,
} from "@/constants/survey-swipe";

const { min, max } = SWIPE_THRESHOLD_LIMITS_PX;

// How far (px) a card of this width goes for its answer to be given.
export const getSwipeThreshold = (cardWidth: number): number =>
  Math.min(Math.max(cardWidth * SWIPE_THRESHOLD_SHARE, min), max);
