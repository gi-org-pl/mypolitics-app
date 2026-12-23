import { useEffect, useState } from "react";

import type { CompassPlanePoint, ResolvedCategoryArrow } from "@/types/results";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

const STEP_MS = 600;
const LONGEST_WALK_MS = 4000;
const START_MS = 350;
const CENTRE: CompassPlanePoint = { x: 0, y: 0 };

// The way to the result walked once, when the scene opens: from the centre,
// one category after another, each arrow growing while the point goes along
// it. A quiz of many categories is walked faster, so the whole way stays
// under five seconds. When nothing may move the point is at the result at
// once.
export const useWalk = (arrows: readonly ResolvedCategoryArrow[]) => {
  const isMotionReduced = useIsMotionReduced();
  const [step, setStep] = useState(0);
  const stops = arrows.filter(({ kind }) => kind === "arrow");
  const stepMs = Math.min(STEP_MS, LONGEST_WALK_MS / stops.length);
  const isWalking = !isMotionReduced && step < stops.length;

  useEffect(() => {
    if (!isWalking) return;

    const timer = setTimeout(
      () => setStep((current) => current + 1),
      step === 0 ? START_MS : stepMs,
    );

    return () => clearTimeout(timer);
  }, [isWalking, step, stepMs]);

  return {
    isWalking,
    stepMs,
    point: step > 0 && isWalking ? stops[step].from : CENTRE,
    aheadIds: stops.slice(step).map(({ categoryId }) => categoryId),
  };
};
