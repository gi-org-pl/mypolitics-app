import { useEffect, useState } from "react";

import { MOTION_DURATION_MS } from "@/constants/motion";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

// Whether the skeleton of content that has just arrived is still drawn over
// it, on its way out: for the time of a fade (`MOTION_DURATION_MS`) from the
// moment the loading ends, and never where nothing was loading. Under reduced
// motion, and while the visitor has stopped the movement, it is gone at once.
export const useIsSkeletonLeaving = (isLoading: boolean): boolean => {
  const [state, setState] = useState({ isLoading, isLeaving: false });

  let current = state;

  if (isLoading !== state.isLoading) {
    current = { isLoading, isLeaving: !isLoading && !isMotionReduced() };
    setState(current);
  }

  const { isLeaving } = current;

  useEffect(() => {
    if (!isLeaving) return;

    const timer = setTimeout(
      () => setState((last) => ({ ...last, isLeaving: false })),
      MOTION_DURATION_MS,
    );

    return () => clearTimeout(timer);
  }, [isLeaving]);

  return isLeaving;
};
