import { REDUCED_TRANSPARENCY_QUERY } from "@/constants/survey-swipe-glass";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// Whether the card may turn into glass. Where it may not - the browser cannot
// blur what is behind an element, or the person asked for less motion or less
// transparency - it stays as solid as it is at rest.
export const canShowSwipeGlass = (): boolean =>
  !isMotionReduced() &&
  !window.matchMedia(REDUCED_TRANSPARENCY_QUERY).matches &&
  ["backdrop-filter", "-webkit-backdrop-filter"].some((property) =>
    window.CSS?.supports?.(property, "blur(1px)"),
  );
