import { useEffect, useState } from "react";

import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";

import { useIsMotionReduced } from "./useIsMotionReduced";

// A step that moves on by itself: 0, 1, ... up to `count - 1`, one step every
// `intervalMs`. Without `restMs` it plays once and stays on the last step -
// the end of the movement, the picture that says the most; a new mount plays
// it again. With `restMs` it rests that long on the last step and starts
// again from the first, in a loop. It stands still while `isPaused`. Under
// reduced motion it shows the last step at once, and motion that resumes goes
// on from the step it had reached.
export const useAutoStep = (
  count: number,
  intervalMs: number,
  isPaused = false,
  restMs?: number,
): number => {
  const lastStep = Math.max(count - 1, 0);
  const isStill = useIsMotionReduced();
  const [step, setStep] = useState(0);

  const isDone = step >= lastStep;

  useLoopingMotion(restMs !== undefined && count > 1);

  useEffect(() => {
    if (isStill || isPaused || isDone) return;

    const timer = setInterval(
      () => setStep((current) => Math.min(current + 1, lastStep)),
      intervalMs,
    );

    return () => clearInterval(timer);
  }, [intervalMs, isDone, isPaused, isStill, lastStep]);

  useEffect(() => {
    if (isStill || isPaused || !isDone || restMs === undefined) return;

    const timer = setTimeout(() => setStep(0), restMs);

    return () => clearTimeout(timer);
  }, [isDone, isPaused, isStill, restMs]);

  return isStill ? lastStep : step;
};
