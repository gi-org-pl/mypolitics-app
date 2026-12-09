import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";

// Common ground: big discs on a staggered grid, each cut out of its
// neighbours by a gap in the colour of the base.
export const drawOverlaps = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const radius = unit * 1.9;
  const across = radius * 1.55;
  const down = radius * 1.35;
  const shapes: QuizBackgroundShape[] = [];

  for (let row = -1; row * down < height + radius; row += 1) {
    for (let column = -1; column * across < width + radius; column += 1) {
      const centre = {
        x: column * across + (row % 2 === 0 ? 0 : across / 2),
        y: row * down,
      };

      shapes.push(
        toCircle(
          { ...centre, r: radius },
          {
            fill: canvas.tint(
              canvas.colorAt(column + row * 2),
              canvas.random() < 0.5 ? 0.5 : 0.26,
              centre,
              radius,
            ),
            outline: { color: canvas.base, width: unit * 0.3 },
          },
        ),
      );
    }
  }

  return shapes;
};
