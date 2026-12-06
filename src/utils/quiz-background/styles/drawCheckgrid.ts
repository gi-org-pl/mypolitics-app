import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toLineData } from "@/utils/quiz-background/shapes/toLineData";
import { toPath } from "@/utils/quiz-background/shapes/toPath";
import { toRect } from "@/utils/quiz-background/shapes/toRect";

// Answer grid: big rounded boxes over the whole canvas, empty far from the
// focus, filled and ticked towards it.
export const drawCheckgrid = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, width, height, diagonal } = canvas;
  const size = unit * 1.55;
  const gap = unit * 0.6;
  const columns = Math.ceil(width / (size + gap)) + 1;
  const rows = Math.ceil(height / (size + gap)) + 1;
  const left = (width - columns * (size + gap) + gap) / 2;
  const topEdge = (height - rows * (size + gap) + gap) / 2;
  const shapes: QuizBackgroundShape[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = left + column * (size + gap);
      const y = topEdge + row * (size + gap);
      const centre = { x: x + size / 2, y: y + size / 2 };
      const nearness =
        1 - Math.hypot(centre.x - focus.x, centre.y - focus.y) / diagonal;
      const isTicked = nearness + (canvas.random() - 0.5) * 0.4 > 0.62;

      if (isTicked) {
        shapes.push(
          toRect(
            { x, y, width: size, height: size, rx: size * 0.32 },
            {
              fill: canvas.tint(
                canvas.colorAt(column + row),
                0.7,
                centre,
                size * Math.SQRT1_2,
              ),
            },
          ),
          toPath(
            toLineData([
              { x: x + size * 0.28, y: y + size * 0.52 },
              { x: x + size * 0.44, y: y + size * 0.68 },
              { x: x + size * 0.74, y: y + size * 0.36 },
            ]),
            { stroke: canvas.base, width: size * 0.12 },
          ),
        );
      } else {
        shapes.push(
          toRect(
            {
              x: x + size * 0.06,
              y: y + size * 0.06,
              width: size * 0.88,
              height: size * 0.88,
              rx: size * 0.3,
            },
            {
              stroke: canvas.muted(centre, size * Math.SQRT1_2),
              width: size * 0.12,
            },
          ),
        );
      }
    }
  }

  return shapes;
};
