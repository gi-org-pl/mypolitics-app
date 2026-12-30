import { useEffect, useState } from "react";

import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

// The example shown, which moves on to the next one by itself every
// `intervalMs` and back to the first after the last, until the person picks
// one: from then on it stays where they put it. It holds still while `isHeld`
// (the pointer or the focus is on the examples), under reduced motion and with
// fewer than two examples.
export const useExampleAdvance = (
  count: number,
  intervalMs: number,
  isHeld: boolean,
): { index: number; pick: (index: number) => void } => {
  const [index, setIndex] = useState(0);
  const [isPicked, setIsPicked] = useState(false);
  const isStill = useIsMotionReduced();

  useLoopingMotion(count > 1 && !isPicked);

  useEffect(() => {
    if (isPicked || isHeld || isStill || count < 2) return;

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % count),
      intervalMs,
    );

    return () => clearInterval(timer);
  }, [count, intervalMs, isHeld, isPicked, isStill]);

  const pick = (picked: number) => {
    setIsPicked(true);
    setIndex(picked);
  };

  return { index, pick };
};
