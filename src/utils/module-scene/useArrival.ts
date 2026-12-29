import { useEffect, useState } from "react";

import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

// Whether a scene that has just opened stands at its result: not in its first
// frame, so that its marks travel there from the middle, and at once when
// nothing may move.
export const useArrival = (): boolean => {
  const [hasArrived, setHasArrived] = useState(false);
  const isMotionReduced = useIsMotionReduced();

  useEffect(() => {
    const frame = requestAnimationFrame(() => setHasArrived(true));

    return () => cancelAnimationFrame(frame);
  }, []);

  return hasArrived || isMotionReduced;
};
