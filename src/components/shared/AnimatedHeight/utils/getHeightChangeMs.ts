import { MOTION_LONG_DURATION_MS, MOTION_MS_PER_PX } from "@/constants/motion";
import { getValueDurationMs } from "@/utils/transition/getValueDurationMs";

// How long a box takes to change its height by `distancePx`: the pace of the
// place it is in (MOTION_DURATION_MS, or the slower pace of the example
// results of a quiz's landing page), and MOTION_MS_PER_PX more for every
// pixel, up to MOTION_LONG_DURATION_MS - or the pace itself, if that is
// slower.
export const getHeightChangeMs = (box: Element, distancePx: number): number => {
  const paceMs = getValueDurationMs(box);

  return Math.round(
    Math.min(
      Math.max(paceMs, MOTION_LONG_DURATION_MS),
      paceMs + distancePx * MOTION_MS_PER_PX,
    ),
  );
};
