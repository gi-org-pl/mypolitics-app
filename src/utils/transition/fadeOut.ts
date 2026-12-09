import { MOTION_EASING, MOTION_EXIT_DURATION_MS } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// Takes content that is leaving to transparent, in the short time of an exit,
// and keeps it so until it is removed. Under reduced motion, and where the
// browser cannot animate, it is hidden at once.
export const fadeOut = (element: HTMLElement): void => {
  if (typeof element.animate !== "function" || isMotionReduced()) {
    element.style.opacity = "0";

    return;
  }

  element.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: MOTION_EXIT_DURATION_MS,
    easing: MOTION_EASING,
    fill: "forwards",
  });
};
