import type { SkeletonTone } from "@/types/skeleton";

// How much later the light reaches the next skeleton, and after how many the
// delay starts again: neighbours pass it on, and a long list is not all at a
// different moment.
export const SWEEP_STEP_MS = 140;
export const SWEEP_STEPS = 6;

export const LIGHT_CLASS_NAMES: Record<SkeletonTone, string> = {
  light: "via-white/60",
  dark: "via-white/12",
};
