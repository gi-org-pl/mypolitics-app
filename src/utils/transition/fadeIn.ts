import { MOTION_DURATION_MS, MOTION_EASING } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// Brings content that has just appeared in from transparent. Under reduced
// motion, and where the browser cannot animate, it is simply there.
export const fadeIn = (element: Element): void => {
  if (typeof element.animate !== "function" || isMotionReduced()) return;

  element.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: MOTION_DURATION_MS,
    easing: MOTION_EASING,
  });
};
