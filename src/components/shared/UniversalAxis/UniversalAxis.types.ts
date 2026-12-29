import type { AxisEntry, AxisLayoutInput } from "@/types/axis";

// The two ends of an axis.
export type AxisSide = "start" | "end";

// What the mark at one end of a bar does when pressed, in place of opening
// the card of its orientation: the name of the button and its action.
export interface UniversalAxisMarkAction {
  label: string; // passed translated
  onClick: () => void;
  opensDialog?: boolean; // announced as such. Default true
}

export interface UniversalAxisProps extends AxisLayoutInput {
  showLabels?: boolean;
  hasDetails?: boolean; // the marks open the details of their orientations. Default: they do. A checkpoint card turns it off: it explains no orientation
  description?: string; // replaces the description the bar writes for itself. Passed translated. Blank = the bar's own
  group?: AxisEntry[]; // the others of a group, each drawn as a marker only. Given = the single comparison is not drawn
  markActions?: Partial<Record<AxisSide, UniversalAxisMarkAction>>; // given = the marks run these actions and open no orientation card
}
