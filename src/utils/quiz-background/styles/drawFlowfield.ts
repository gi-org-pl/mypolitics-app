import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toPath } from "@/utils/quiz-background/shapes/toPath";
import { toSmoothPath } from "@/utils/quiz-background/shapes/toSmoothPath";

// Waving ribbons: thick smooth waves, one every few units of height, across
// the whole width.
export const drawFlowfield = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.max(3, Math.round(height / (unit * 2.3)));

  for (let index = 0; index < count; index += 1) {
    const y = ((index + 0.5) / count) * height;
    const amplitude = unit * (0.5 + canvas.random() * 0.6);
    const phase = canvas.random() * 6;
    const steps = Math.max(5, Math.round(width / (unit * 3)));
    const points = Array.from({ length: steps + 1 }, (_, step) => ({
      x: -unit + (step * (width + 2 * unit)) / steps,
      y: y + Math.sin(step * 1.1 + phase) * amplitude,
    }));

    shapes.push(
      toPath(toSmoothPath(points), {
        stroke: canvas.tint(
          canvas.colorAt(index),
          0.55,
          { x: width / 2, y },
          Math.hypot(width / 2 + unit, amplitude) + unit * 0.275,
        ),
        width: unit * 0.55,
      }),
    );
  }

  return shapes;
};
