import type { ComparisonCounts, ComparisonMode } from "@/types/comparison";

export interface SummaryScoreProps {
  mode: ComparisonMode;
  score?: number; // 0-100. Absent = no question can be compared
  counts: Pick<ComparisonCounts, "answered" | "total">;
}
