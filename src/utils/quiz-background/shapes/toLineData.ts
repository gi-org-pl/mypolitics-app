import type { QuizBackgroundPoint } from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

// Straight segments through the points, as SVG path data with rounded
// numbers.
export const toLineData = (points: readonly QuizBackgroundPoint[]): string =>
  points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${roundToTenth(point.x)} ${roundToTenth(point.y)}`,
    )
    .join(" ");
