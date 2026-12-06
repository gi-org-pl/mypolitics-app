import type { AxisEntry } from "@/types/axis";
import type { ResultEntry } from "@/types/results";

export interface DoubleAxisChartProps {
  start: ResultEntry;
  end: ResultEntry;
  marker?: number | false;
  comparison?: AxisEntry;
  comparisons?: AxisEntry[]; // every other of a group, drawn as markers only
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}
