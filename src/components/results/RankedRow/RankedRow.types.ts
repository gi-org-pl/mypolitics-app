import type { AxisEntry } from "@/types/axis";
import type { Orientation } from "@/types/orientation";

export interface RankedBadge {
  iconUrl?: string;
  text?: string;
  label?: string;
}

export interface RankedEntry {
  orientation: Orientation;
  value?: number;
  badge?: RankedBadge;
}

export interface RankedRowProps {
  entry: RankedEntry;
  comparison?: AxisEntry;
  group?: AxisEntry[]; // every other of a group, each a marker on the bar. Given = the single comparison is not drawn
  prefix?: string;
  isHeading?: boolean;
  hasDetails?: boolean; // false = the mark of the bar does not open its orientation
  hasBar?: boolean; // false = a row of a list with no values: the mark of the orientation beside its name, and no bar
}
