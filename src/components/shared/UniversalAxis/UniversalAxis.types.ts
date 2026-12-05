import type { AxisLayoutInput } from "@/types/axis";

export interface UniversalAxisProps extends AxisLayoutInput {
  showLabels?: boolean;
  hasDetails?: boolean; // the marks open the details of their orientations. Default: they do. A checkpoint card turns it off: it explains no orientation
  description?: string; // replaces the description the bar writes for itself. Passed translated. Blank = the bar's own
}
