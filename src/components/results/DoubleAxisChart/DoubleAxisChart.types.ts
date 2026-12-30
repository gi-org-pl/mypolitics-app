import type { AxisComparisonEntry, AxisScale } from "@/types/axis";
import type { ResultEntry } from "@/types/results";

export interface DoubleAxisChartProps {
  start: ResultEntry;
  end: ResultEntry;
  marker?: number | false;
  axisScale?: AxisScale; // default proportional
  comparison?: AxisComparisonEntry;
  comparisons?: AxisComparisonEntry[]; // every other of a group, drawn as markers only
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}
