import type { QuizBackgroundPoint } from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

// A smooth curve through the points (a Catmull-Rom spline written as cubic
// Bezier segments), as SVG path data with rounded numbers.
export const toSmoothPath = (
  points: readonly QuizBackgroundPoint[],
): string => {
  const [first] = points;
  let data = `M${roundToTenth(first.x)} ${roundToTenth(first.y)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const before = points[index - 1] ?? points[index];
    const from = points[index];
    const to = points[index + 1];
    const after = points[index + 2] ?? to;
    const numbers = [
      from.x + (to.x - before.x) / 6,
      from.y + (to.y - before.y) / 6,
      to.x - (after.x - from.x) / 6,
      to.y - (after.y - from.y) / 6,
      to.x,
      to.y,
    ].map(roundToTenth);

    data += ` C${numbers.join(" ")}`;
  }

  return data;
};
