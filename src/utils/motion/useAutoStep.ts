import { useEffect, useState } from "react";

import { prefersReducedMotion } from "./prefersReducedMotion";

// A step that moves on by itself, once: 0, 1, ... up to `count - 1`, one step
// every `intervalMs`, and it stays on the last step - the end of the
// movement, the picture that says the most. A new mount plays it again. It
// stands still while `isPaused`, and always under reduced motion, where it
// shows the last step at once.
export const useAutoStep = (
  count: number,
  intervalMs: number,
  isPaused = false,
): number => {
  const lastStep = Math.max(count - 1, 0);
  const [isStill] = useState(prefersReducedMotion);
  const [step, setStep] = useState(isStill ? lastStep : 0);

  const isDone = step >= lastStep;

  useEffect(() => {
    if (isStill || isPaused || isDone) return;

    const timer = setInterval(
      () => setStep((current) => Math.min(current + 1, lastStep)),
      intervalMs,
    );

    return () => clearInterval(timer);
  }, [intervalMs, isDone, isPaused, isStill, lastStep]);

  return step;
};
