import { useEffect, useState } from "react";

import { easeInOutCubic } from "./easeInOutCubic";
import { useIsMotionReduced } from "./useIsMotionReduced";

// A number that counts up from 0 to the target, eased in and out over the
// duration, once it is told to run. Under reduced motion it is the target from
// the first render on, never 0 for a frame, and motion stopped halfway takes
// it to the target. Before it runs it is 0.
export const useCountUp = (
  target: number,
  isRunning: boolean,
  durationMs: number,
): number => {
  const [value, setValue] = useState(0);
  const isInstant = useIsMotionReduced() && isRunning;

  useEffect(() => {
    if (!isRunning || isInstant) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);

      setValue(Math.round(target * easeInOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target, isRunning, isInstant, durationMs]);

  if (isInstant) return target;

  return isRunning ? value : 0;
};
