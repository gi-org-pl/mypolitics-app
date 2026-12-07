import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useOrientationRowMotion } from "@/utils/orientation-row/useOrientationRowMotion";
import { useOrientationShift } from "@/utils/orientation-row/useOrientationShift";

import { FEATURED_ROW_TIMINGS } from "../QuizCardFeatured.constants";

// The motion of a featured card's row at a steady beat: one place on a
// phone, a group of three from the tablet up. It stops as the rows of the
// other cards do (useOrientationRowMotion): under reduced motion, while the
// card is pointed at with a mouse or focused, off screen, or the tab is
// hidden. The ref and the handlers go on the card.
export const useFeaturedRowMotion = <Element extends HTMLElement>(
  count: number,
) => {
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const timing = FEATURED_ROW_TIMINGS[isPhone ? "phone" : "wide"];
  const { ref, step, handlers } = useOrientationRowMotion<Element>(count, {
    minMs: timing.intervalMs,
    maxMs: timing.intervalMs,
  });
  const shift = useOrientationShift(step, timing.durationMs);

  return { ref, handlers, shift, lead: timing.lead };
};
