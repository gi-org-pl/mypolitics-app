import { useEffect, useState } from "react";

import { useIsMotionPaused } from "./useIsMotionPaused";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export interface RandomStepOptions {
  minMs: number; // the shortest wait before the next step
  maxMs: number; // the longest one
  isPaused?: boolean;
  random?: () => number; // a number in [0, 1); Math.random unless a test seeds it
}

// A step that moves on by itself, round and round: 0, 1, ... `count - 1`, 0,
// ... The wait before each step is drawn anew between `minMs` and `maxMs`, so
// several things that use it never move together. It stands still while
// `isPaused`, under reduced motion, while the visitor has stopped the
// movement with the stop-motion button and with fewer than two steps; a
// pause keeps the step it reached.
export const useRandomStep = (
  count: number,
  { minMs, maxMs, isPaused = false, random = Math.random }: RandomStepOptions,
): number => {
  const isReducedMotion = usePrefersReducedMotion();
  const isMotionPaused = useIsMotionPaused();
  const [step, setStep] = useState(0);
  const isStill = isPaused || isReducedMotion || isMotionPaused || count < 2;

  useEffect(() => {
    if (isStill) return;

    const timer = setTimeout(
      () => setStep((current) => (current + 1) % count),
      minMs + random() * (maxMs - minMs),
    );

    return () => clearTimeout(timer);
  }, [isStill, step, count, minMs, maxMs, random]);

  return count > 0 ? step % count : 0;
};
