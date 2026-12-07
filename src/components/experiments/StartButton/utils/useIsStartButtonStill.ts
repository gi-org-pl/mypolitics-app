import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";
import { usePrefersReducedMotion } from "@/utils/motion/usePrefersReducedMotion";

// Whether the start button shows its still version: when the story asks for
// it, when the visitor asked the system for less movement, and when they
// stopped the movement with the stop-motion button. The prerender gets the
// still version, as everywhere else in the app.
export const useIsStartButtonStill = (isMotionReduced = false): boolean => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMotionPaused = useIsMotionPaused();

  return isMotionReduced || prefersReducedMotion || isMotionPaused;
};
