import type { AxisEntry, AxisLayoutInput } from "@/types/axis";

// The two ends of an axis.
export type AxisSide = "start" | "end";

export interface UniversalAxisProps extends AxisLayoutInput {
  showLabels?: boolean;
  description?: string; // replaces the description the bar writes for itself. Passed translated. Blank = the bar's own
  group?: AxisEntry[]; // the others of a group, each drawn as a marker only. Given = the single comparison is not drawn
}
