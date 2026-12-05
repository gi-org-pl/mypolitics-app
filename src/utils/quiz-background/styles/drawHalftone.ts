import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";

// Dot gradient: big dots over the whole field, largest at the focus and
// shrinking away from it.
export const drawHalftone = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, width, height } = canvas;
  const step = unit * 2.2;
  const shapes: QuizBackgroundShape[] = [];

  for (let y = step / 2; y < height + step / 2; y += step) {
    for (let x = step / 2; x < width + step / 2; x += step) {
      const distance =
        Math.hypot(x - focus.x, y - focus.y) / Math.max(width, height);
      const r = unit * Math.max(0.28, 0.95 - distance * 1.4);
      const point = { x, y };

      shapes.push(
        toCircle(
          { ...point, r },
          {
            fill: canvas.tint(
              canvas.colorAt(Math.floor(distance * 6)),
              0.72,
              point,
              r,
            ),
          },
        ),
      );
    }
  }

  return shapes;
};
