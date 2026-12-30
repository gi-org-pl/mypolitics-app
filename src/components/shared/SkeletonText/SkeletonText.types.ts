import type { SkeletonTone } from "@/types/skeleton";

export interface SkeletonTextProps {
  tone: SkeletonTone;
  lines: readonly string[]; // the width of each line, as a class name; a line can also hide itself at some widths
  text?: string; // a text as long as the one on its way, never shown: it takes as many of the lines as it needs
}
