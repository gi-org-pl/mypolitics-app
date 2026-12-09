import { isMotionPaused } from "./isMotionPaused";
import { prefersReducedMotion } from "./prefersReducedMotion";

// Whether a change of state has to happen at once, with no movement: the
// visitor asked the system for less motion, or stopped the movement on the
// site with the stop-motion button. Every animation of a change of state -
// content that comes or goes, a box that changes its height, a part that
// moves to its new place - asks this first.
export const isMotionReduced = (): boolean =>
  prefersReducedMotion() || isMotionPaused();
