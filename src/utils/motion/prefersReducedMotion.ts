import { REDUCED_MOTION_QUERY } from "@/constants/motion";

// Whether the browser says the person wants less movement - the starting
// value of `isMotionReduced`, which is what the rest of the app asks. Where
// nothing can say what they want the answer is yes: movement is an extra.
export const prefersReducedMotion = (): boolean =>
  typeof window.matchMedia !== "function" ||
  window.matchMedia(REDUCED_MOTION_QUERY).matches;
