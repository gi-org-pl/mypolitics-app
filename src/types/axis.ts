import type { AvatarValue } from "@/types/avatar";
import type { Orientation } from "@/types/orientation";

export interface AxisEntry {
  orientation: Orientation;
  value?: number;
}

// Somebody else on a bar: their value at its start and, on a bar with two
// sides, the one at its end.
export interface AxisComparisonEntry extends AxisEntry {
  endValue?: number;
}

// How a bar with two sides is read. Proportional: the sides share the whole
// bar and add up to 100%. Separate: each side has its own percent, and what
// is left stays empty between them.
export type AxisScale = "proportional" | "separate";

export interface AxisShare {
  value: number; // the exact place on the bar
  displayValue: number; // the whole percent written for it
}

export interface AxisLayoutInput {
  start?: AxisEntry;
  end?: AxisEntry;
  scale?: AxisScale; // default proportional. Says nothing of a bar with one side
  comparison?: AxisComparisonEntry;
  marker?: number | false;
  showValues?: boolean; // default true. false = no number is drawn on or next to any fill
  isMasked?: boolean; // default false. true = the whole track is hatched and nothing else is drawn on it
}

export type AxisMode = "empty" | "one-sided" | "double-sided";

export type AxisValuePlacement = "inside" | "outside" | "hidden";

export interface AxisSideLayout {
  name: string;
  imageUrl?: string;
  avatar?: AvatarValue; // drawn in place of the image
  color?: string;
  hasValue: boolean;
  value: number;
  displayValue: number;
  width: number;
  valuePlacement: AxisValuePlacement;
}

export interface AxisBand {
  from: number;
  to: number;
}

export interface AxisComparisonLayout {
  name: string;
  imageUrl?: string;
  avatar?: AvatarValue; // drawn in place of the image
  color?: string;
  isPerson?: true; // the other side is a person - a friend - drawn by their tint, not their image. Absent for an orientation
  value: number;
  displayValue: number;
  position: number;
  band: AxisBand | null;
}

export interface AxisLayout {
  mode: AxisMode;
  start: AxisSideLayout | null;
  end: AxisSideLayout | null;
  marker: number | null;
  comparison: AxisComparisonLayout | null;
  isMasked?: boolean; // true on a masked bar. Absent on every other one, whose layout is what it always was
}
