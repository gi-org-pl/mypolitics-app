import type { SkeletonTone } from "@/types/skeleton";

export interface SkeletonChipsProps {
  tone: SkeletonTone;
  widths: readonly string[]; // the width of each chip, as a class name
  className: string; // the layout of the real list of facts
}
