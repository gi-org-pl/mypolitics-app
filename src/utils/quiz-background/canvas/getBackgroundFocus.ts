import type {
  QuizBackgroundPoint,
  QuizBackgroundRect,
} from "@/types/quiz-background";

import { getDistanceToRect } from "./getDistanceToRect";

const FOCUS_COLUMNS = [0.25, 0.5, 0.75];
const FOCUS_ROWS = [0.3, 0.5, 0.7];

// The point a style gathers its shapes at: of nine candidates on a 3 by 3
// grid, the one farthest from the text (the first of equals), or the centre
// when the band has no text.
export const getBackgroundFocus = (
  width: number,
  height: number,
  safe?: QuizBackgroundRect,
): QuizBackgroundPoint => {
  let focus = { x: width * 0.5, y: height * 0.5 };

  if (safe === undefined) return focus;

  let best = -1;

  for (const column of FOCUS_COLUMNS) {
    for (const row of FOCUS_ROWS) {
      const candidate = { x: width * column, y: height * row };
      const distance = getDistanceToRect(candidate, safe);

      if (distance > best) {
        best = distance;
        focus = candidate;
      }
    }
  }

  return focus;
};
