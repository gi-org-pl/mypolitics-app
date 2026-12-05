import type {
  QuizBackgroundCanvas,
  QuizBackgroundPoint,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toPath } from "@/utils/quiz-background/shapes/toPath";
import { toSmoothPath } from "@/utils/quiz-background/shapes/toSmoothPath";

// Dotted trails: smooth trails of big dots crossing the whole width, one
// every few units of height, each with a big dot where it ends up.
export const drawTrails = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.max(2, Math.round(height / (unit * 3.2)));

  for (let trail = 0; trail < count; trail += 1) {
    const points: QuizBackgroundPoint[] = [];
    const steps = Math.max(4, Math.round(width / (unit * 4)));
    let y = ((trail + 0.5) / count) * height;

    for (let step = 0; step <= steps; step += 1) {
      points.push({ x: -unit + (step * (width + 2 * unit)) / steps, y });
      y = Math.max(
        unit * 0.6,
        Math.min(height - unit * 0.6, y + (canvas.random() - 0.5) * unit * 3),
      );
    }

    const end = points[Math.floor(steps * (0.55 + canvas.random() * 0.35))];

    shapes.push(
      toPath(toSmoothPath(points), {
        stroke: canvas.tint(canvas.colorAt(trail), 0.5, end, width),
        width: unit * 0.34,
        dashArray: `0 ${roundToTenth(unit * 0.85)}`,
      }),
      toCircle(
        { ...end, r: unit * 0.7 },
        { fill: canvas.tint(canvas.colorAt(trail), 0.88, end, unit * 0.7) },
      ),
    );
  }

  return shapes;
};
