import { useIsMotionPaused } from "./useIsMotionPaused";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// `isMotionReduced` kept up to date while the visitor changes the system
// setting or the stop-motion button, for a component that draws itself
// differently when nothing may move. In the prerender nothing moves, so the
// answer there is yes.
export const useIsMotionReduced = (): boolean => {
  const isReducedMotion = usePrefersReducedMotion();
  const isPaused = useIsMotionPaused();

  return isReducedMotion || isPaused;
};
