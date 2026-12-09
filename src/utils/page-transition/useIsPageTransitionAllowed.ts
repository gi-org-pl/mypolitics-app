import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

// Whether a link or a navigation of the path may ask React Router for a view
// transition (its `viewTransition` option): not when motion is reduced - the
// taker asked the system for less of it, or stopped it with the stop-motion
// button - and the view is then swapped at once, as without the option. The
// prerender and the hydrating render say no: nothing is followed there.
export const useIsPageTransitionAllowed = (): boolean => !useIsMotionReduced();
