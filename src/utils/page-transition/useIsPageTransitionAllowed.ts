import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";
import { usePrefersReducedMotion } from "@/utils/motion/usePrefersReducedMotion";

// Whether a link or a navigation of the path may ask React Router for a view
// transition (its `viewTransition` option): not when the taker asked the
// system for less motion, nor once they stopped motion with the stop-motion
// button - the view is then swapped at once, as without the option. The
// prerender and the hydrating render say no: nothing is followed there.
export const useIsPageTransitionAllowed = (): boolean => {
  const isReducedMotion = usePrefersReducedMotion();
  const isMotionPaused = useIsMotionPaused();

  return !isReducedMotion && !isMotionPaused;
};
