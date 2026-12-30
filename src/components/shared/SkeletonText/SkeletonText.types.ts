import type { SkeletonTone } from "@/types/skeleton";

export interface SkeletonTextProps {
  tone: SkeletonTone;
  lines: readonly string[]; // the width of each line, as a class name; a line can also hide itself at some widths
}
