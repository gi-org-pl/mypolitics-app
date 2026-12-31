import {
  SWIPE_GLOW_STRETCH,
  SWIPE_GLOW_SURGE_REACH,
} from "@/constants/survey-swipe-glow";
import type { SwipeDirection } from "@/types/survey-swipe";
import type { SwipeGlow, SwipeGlowState } from "@/types/survey-swipe-glow";
import { clamp } from "@/utils/number/clamp";

const MAX_SPEED = 8;

// The colour a side has for where its springs are. It gets dense early and
// then goes on spreading; a fast card draws it out long and narrow, and the
// threshold sends a wave through it.
export const toSwipeGlow = (
  direction: SwipeDirection,
  { strength, place, tilt, surge, drift }: SwipeGlowState,
): SwipeGlow => {
  const share = clamp(strength.position, 0, 1);
  const stretch =
    clamp(strength.velocity, -MAX_SPEED, MAX_SPEED) * SWIPE_GLOW_STRETCH;

  return {
    direction,
    density: 1 - (1 - share) ** 2.4,
    reach:
      (0.1 * Math.min(share * 6, 1) + 0.72 * share) *
      (1 + Math.max(stretch, 0) + SWIPE_GLOW_SURGE_REACH * surge.position),
    place: place.position,
    width: 1 - 0.8 * Math.abs(stretch) + 0.2 * surge.position,
    tilt: tilt.position,
    drift,
  };
};
