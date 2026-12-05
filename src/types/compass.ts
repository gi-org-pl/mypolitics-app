import type { ScoreTotal } from "@/types/checkpoint";

// A point of the compass plane: `x` and `y` from -1 to 1, `y` up - the
// coordinates `getNolanPosition` gives.
export interface PlanePoint {
  x: number;
  y: number;
}

// The totals of the four sides of a compass, in this order: the start and
// the end of the horizontal axis, the start and the end of the vertical one.
export type CompassSideTotals = readonly ScoreTotal[];

// What one question of a result gives the four sides: with each of its
// possible answers, when skipped, and which answer the taker chose.
export interface QuestionContribution {
  answers: CompassSideTotals[]; // in the question's order of possible answers
  skipped: CompassSideTotals; // no points, the full maximum
  chosen: number | null; // the place of the chosen answer; null = skipped
}
