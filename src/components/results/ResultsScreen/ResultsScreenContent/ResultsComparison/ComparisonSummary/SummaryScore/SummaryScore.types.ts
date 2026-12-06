import type { ComparisonCounts, ComparisonMode } from "@/types/comparison";

export interface SummaryScoreProps {
  mode: ComparisonMode;
  score?: number; // 0-100. Absent = no question can be compared
  counts: Pick<ComparisonCounts, "answered" | "total">;
  isViewerIn?: boolean; // the viewer is one of the people compared. Default true; false = the sentence speaks of them
}
