import type { AxisComparisonEntry, AxisScale } from "@/types/axis";
import type { Orientation } from "@/types/orientation";
import type { ResultEntry } from "@/types/results";

export interface AxisPair {
  id: string;
  start: ResultEntry;
  end: ResultEntry;
}

export interface AxisGroup {
  name?: string;
  axes: AxisPair[];
}

export interface AxisComparison {
  orientation: Orientation;
  values: Record<string, Pick<AxisComparisonEntry, "value" | "endValue">>; // by axis
}

export interface MultiAxisChartProps {
  title?: string;
  groups: AxisGroup[];
  marker?: number | false;
  axisScale?: AxisScale; // default proportional
  comparison?: AxisComparison;
  comparisons?: AxisComparison[]; // every other of a group, each a marker on every bar
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}
