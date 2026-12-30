import { SWIPE_GLOW_STILL_REACH } from "@/constants/survey-swipe-glow";
import type { SwipeDirection } from "@/types/survey-swipe";
import type { SwipeGlow } from "@/types/survey-swipe-glow";

// The colour of a side that only gets denser: it does not flow, spread or
// follow anything.
export const getStillSwipeGlow = (
  direction: SwipeDirection,
  density: number,
): SwipeGlow => ({
  direction,
  density,
  reach: SWIPE_GLOW_STILL_REACH,
  place: 0.5,
  width: 1,
  tilt: 0,
  drift: 0,
});
