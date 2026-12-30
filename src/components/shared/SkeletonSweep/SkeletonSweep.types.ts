import type { SkeletonTone } from "@/types/skeleton";

export interface SkeletonSweepProps {
  tone: SkeletonTone;
  index?: number; // the place of the skeleton among its neighbours: each starts a little after the one before
}
