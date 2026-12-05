import { useEffect, useState } from "react";

import { easeInOutCubic } from "./easeInOutCubic";
import { prefersReducedMotion } from "./prefersReducedMotion";

// A number that counts up from 0 to the target, eased in and out over the
// duration, once it is told to run; under reduced motion it is the target at
// once. Before it runs it is 0.
export const useCountUp = (
  target: number,
  isRunning: boolean,
  durationMs: number,
): number => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    if (prefersReducedMotion()) {
      setValue(target);

      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);

      setValue(Math.round(target * easeInOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target, isRunning, durationMs]);

  return isRunning ? value : 0;
};
