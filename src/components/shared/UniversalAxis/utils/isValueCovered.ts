import type { AxisSide } from "../UniversalAxis.types";

// Whether a marker of a group stands where the number of a fill is written:
// at the inner end of the fill - its width from the start of the bar for the
// start side, from the end for the end side - give or take the clearance.
// Positions are in percent of the bar.
export const isValueCovered = (
  side: AxisSide,
  width: number,
  positions: readonly number[],
  clearance: number,
): boolean => {
  const edge = side === "start" ? width : 100 - width;

  return positions.some((position) => Math.abs(position - edge) < clearance);
};
