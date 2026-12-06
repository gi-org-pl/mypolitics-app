import type { AxisLayout, AxisSideLayout } from "@/types/axis";

import { VALUE_CLEARANCE } from "../UniversalAxis.constants";
import type { AxisSide } from "../UniversalAxis.types";
import { isValueCovered } from "./isValueCovered";

const uncover = (
  side: AxisSide,
  entry: AxisSideLayout | null,
  positions: readonly number[],
): AxisSideLayout | null =>
  entry && isValueCovered(side, entry.width, positions, VALUE_CLEARANCE)
    ? { ...entry, valuePlacement: "hidden" }
    : entry;

// The layout of a bar with a group on it: a number on a side that a marker
// of the group would cover is not written. `positions` are the centres of
// the markers, 0-100.
export const uncoverGroupValues = (
  layout: AxisLayout,
  positions: readonly number[],
): AxisLayout => ({
  ...layout,
  start: uncover("start", layout.start, positions),
  end: uncover("end", layout.end, positions),
});
