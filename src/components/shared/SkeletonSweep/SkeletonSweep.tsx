import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";

import {
  LIGHT_CLASS_NAMES,
  SWEEP_STEP_MS,
  SWEEP_STEPS,
} from "./SkeletonSweep.constants";
import type { SkeletonSweepProps } from "./SkeletonSweep.types";

// The soft light that crosses a skeleton while its content is on its way,
// the one animation of every skeleton. It fills its parent, which clips it.
// There is none under reduced motion or after the stop-motion button: the
// shapes say enough by themselves.
export const SkeletonSweep = ({ tone, index = 0 }: SkeletonSweepProps) => {
  const isPaused = useIsMotionPaused();

  if (isPaused) return null;

  return (
    <span
      data-testid="skeleton-sweep"
      className={`pointer-events-none absolute inset-0 animate-skeleton-sweep bg-linear-to-r from-transparent to-transparent motion-reduce:hidden forced-colors:hidden ${LIGHT_CLASS_NAMES[tone]}`}
      style={{ animationDelay: `${(index % SWEEP_STEPS) * SWEEP_STEP_MS}ms` }}
    />
  );
};
