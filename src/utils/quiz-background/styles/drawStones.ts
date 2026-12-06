import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toRect } from "@/utils/quiz-background/shapes/toRect";

// Stepping stones: rows of pebbles crossing the canvas on gentle arcs,
// growing towards one end.
export const drawStones = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.max(1, Math.round(height / (unit * 4.5)));

  for (let row = 0; row < count; row += 1) {
    const steps = Math.max(4, Math.round(width / (unit * 3.2)));
    const baseline = ((row + 0.5) / count) * height;

    for (let step = 0; step <= steps; step += 1) {
      const share = step / steps;
      const point = {
        x: -unit + share * (width + 2 * unit),
        y: baseline + Math.sin(share * Math.PI * 1.3 + row) * unit * 1.1,
      };
      const size = unit * (0.45 + (row % 2 === 0 ? share : 1 - share) * 0.7);

      shapes.push(
        toRect(
          {
            x: point.x - size * 1.2,
            y: point.y - size * 0.62,
            width: size * 2.4,
            height: size * 1.24,
            rx: size * 0.62,
          },
          {
            fill: canvas.tint(
              canvas.colorAt(step + row),
              0.62,
              point,
              Math.hypot(size * 1.2, size * 0.62),
            ),
          },
        ),
      );
    }
  }

  return shapes;
};
