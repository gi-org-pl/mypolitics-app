import type { Agreement } from "@/types/comparison";

export interface SplitCountProps {
  part: Agreement; // which part of the split
  count: number; // how many questions are in it
  colorClassName: string; // the background of its part of the bar
}
