import { useEffect, useState } from "react";

import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";

import { useIsMotionReduced } from "./useIsMotionReduced";

export interface RandomStepOptions {
  minMs: number; // the shortest wait before the next step
  maxMs: number; // the longest one
  isPaused?: boolean;
  random?: () => number; // a number in [0, 1); Math.random unless a test seeds it
}

// A step that moves on by itself, round and round: 0, 1, ... `count - 1`, 0,
// ... The wait before each step is drawn anew between `minMs` and `maxMs`, so
// several things that use it never move together. It stands still while
// `isPaused`, under reduced motion and with fewer than two steps, and keeps
// the step it reached.
export const useRandomStep = (
  count: number,
  { minMs, maxMs, isPaused = false, random = Math.random }: RandomStepOptions,
): number => {
  const isMotionReduced = useIsMotionReduced();
  const [step, setStep] = useState(0);
  const isStill = isPaused || isMotionReduced || count < 2;

  useLoopingMotion(count > 1);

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
