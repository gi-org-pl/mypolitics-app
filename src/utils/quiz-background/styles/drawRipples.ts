import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";

// Circles: fat concentric rings from a centre beside the focus, covering the
// whole canvas.
export const drawRipples = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, width, height, diagonal } = canvas;
  const centre = {
    x: focus.x + (focus.x > width / 2 ? 1 : -1) * unit * 2,
    y: focus.y + (focus.y > height / 2 ? 1 : -1) * unit,
  };
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.ceil(diagonal / (unit * 1.3));

  for (let index = count; index >= 1; index -= 1) {
    const r = unit * (0.9 + index * 1.3);

    shapes.push(
      toCircle(
        { ...centre, r },
        {
          stroke: canvas.tint(
            canvas.colorAt(index),
            Math.max(0.14, 0.5 - index * 0.04),
            centre,
            r + unit * 0.25,
          ),
          width: unit * 0.5,
        },
      ),
    );
  }

  shapes.push(
    toCircle(
      { ...centre, r: unit * 0.8 },
      { fill: canvas.tint(canvas.colorAt(0), 0.9, centre, unit * 0.8) },
    ),
  );

  return shapes;
};
