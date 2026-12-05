import type { ScoreTotal } from "@/types/checkpoint";
import type { CompassSideTotals, PlanePoint } from "@/types/compass";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { getScoreValue } from "@/utils/running-state/scores/getScoreValue";

const value = (total?: ScoreTotal): number | undefined =>
  total ? getScoreValue(total) : undefined;

// Where the totals of the four sides put a taker on the compass: each side's
// value (`getScoreValue`), then the Nolan position of the two axes. Null
// while a side has no maximum.
export const toSidePosition = (
  totals: CompassSideTotals,
): PlanePoint | null => {
  const [horizontalStart, horizontalEnd, verticalStart, verticalEnd] = totals;
  const position = getNolanPosition(
    { start: value(horizontalStart), end: value(horizontalEnd) },
    { start: value(verticalStart), end: value(verticalEnd) },
  );

  return position ? { x: position.x, y: position.y } : null;
};
