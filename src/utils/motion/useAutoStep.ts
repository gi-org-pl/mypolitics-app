import { useEffect, useState } from "react";

import { prefersReducedMotion } from "./prefersReducedMotion";

// A step that moves on by itself: 0, 1, ... up to `count - 1`, then back to
// 0, one step every `intervalMs`. It stands still while `isPaused`, and
// always under reduced motion, where it shows the last step - the end of the
// movement, not its start.
export const useAutoStep = (
  count: number,
  intervalMs: number,
  isPaused = false,
): number => {
  const [isStill] = useState(prefersReducedMotion);
  const [step, setStep] = useState(isStill ? Math.max(count - 1, 0) : 0);

  useEffect(() => {
    if (isStill || isPaused || count < 2) return;

    const timer = setInterval(
      () => setStep((current) => (current + 1) % count),
      intervalMs,
    );

    return () => clearInterval(timer);
  }, [count, intervalMs, isPaused, isStill]);

  return step;
};
