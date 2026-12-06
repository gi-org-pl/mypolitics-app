import type { AxisEntry } from "@/types/axis";
import type { Orientation } from "@/types/orientation";

export interface SingleAxisChartProps {
  orientation: Orientation;
  value?: number;
  marker?: number | false;
  comparison?: AxisEntry;
  comparisons?: AxisEntry[]; // every other of a group, drawn as markers only
  onStatsClick?: () => void;
  onInfoClick?: () => void;
}
