import type { Orientation } from "@/types/orientation";

export interface QuizLearnComparisonTrackProps {
  people: readonly Orientation[];
  positions: readonly number[]; // where each of them stands now, in % of the axis
}
