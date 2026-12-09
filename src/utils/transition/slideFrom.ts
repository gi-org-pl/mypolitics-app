import { MOTION_DURATION_MS, MOTION_EASING } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// A shift smaller than this is not a movement: the part is simply in place.
const MIN_SHIFT_PX = 1;

// Moves a part that changed its place - the same heading drawn in another
// view, a row of a ranking whose order changed - from where it was seen to
// where the layout now puts it, by a translation alone, so nothing around it
// is laid out again. It takes `durationMs`: MOTION_DURATION_MS unless the
// caller knows the pace of the place the part is in. Returns whether it
// moves: not under reduced motion, not for a shift of less than a pixel, and
// not where the browser cannot animate.
export const slideFrom = (
  element: Element,
  shiftX: number,
  shiftY: number,
  durationMs = MOTION_DURATION_MS,
): boolean => {
  if (
    typeof element.animate !== "function" ||
    isMotionReduced() ||
    (Math.abs(shiftX) < MIN_SHIFT_PX && Math.abs(shiftY) < MIN_SHIFT_PX)
  ) {
    return false;
  }

  element.animate(
    [
      { transform: `translate(${shiftX}px, ${shiftY}px)` },
      { transform: "translate(0, 0)" },
    ],
    { duration: durationMs, easing: MOTION_EASING },
  );

  return true;
};
