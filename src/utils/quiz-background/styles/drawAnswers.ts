import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toRect } from "@/utils/quiz-background/shapes/toRect";

// Answer bars: rows of fat bars like the logo's over the whole canvas, one
// chosen in each row.
export const drawAnswers = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const barHeight = unit * 0.95;
  const gap = unit * 0.55;
  const rows = Math.ceil(height / (barHeight + gap)) + 1;
  const topEdge = (height - rows * (barHeight + gap) + gap) / 2;
  const shapes: QuizBackgroundShape[] = [];

  for (let row = 0; row < rows; row += 1) {
    const y = topEdge + row * (barHeight + gap);
    const bars: { x: number; length: number }[] = [];
    let x = -unit * (1 + canvas.random() * 3);

    while (x < width + unit) {
      const length = unit * (2 + canvas.random() * 3);

      bars.push({ x, length });
      x += length + gap;
    }

    const chosen = Math.floor(canvas.random() * bars.length);

    for (const [index, bar] of bars.entries()) {
      const centre = { x: bar.x + bar.length / 2, y: y + barHeight / 2 };
      const reach = Math.hypot(bar.length / 2, barHeight / 2);

      shapes.push(
        toRect(
          {
            x: bar.x,
            y,
            width: Math.max(bar.length, barHeight),
            height: barHeight,
            rx: barHeight / 2,
          },
          {
            fill:
              index === chosen
                ? canvas.tint(canvas.colorAt(row), 0.85, centre, reach)
                : canvas.quiet(centre, reach),
          },
        ),
      );
    }
  }

  return shapes;
};
