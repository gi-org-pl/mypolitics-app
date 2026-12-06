import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toRect } from "@/utils/quiz-background/shapes/toRect";

// Mosaic: big rounded tiles, single and double, covering the canvas.
export const drawMosaic = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const size = unit * 1.7;
  const gap = unit * 0.5;
  const columns = Math.ceil(width / (size + gap)) + 1;
  const rows = Math.ceil(height / (size + gap)) + 1;
  const left = (width - columns * (size + gap) + gap) / 2;
  const topEdge = (height - rows * (size + gap) + gap) / 2;
  const shapes: QuizBackgroundShape[] = [];

  for (let row = 0; row < rows; row += 1) {
    let column = 0;

    while (column < columns) {
      const isWide = column < columns - 1 && canvas.random() < 0.35;
      const x = left + column * (size + gap);
      const y = topEdge + row * (size + gap);
      const tileWidth = isWide ? 2 * size + gap : size;
      const isLit = canvas.random() < 0.42;
      const centre = { x: x + tileWidth / 2, y: y + size / 2 };

      shapes.push(
        toRect(
          { x, y, width: tileWidth, height: size, rx: size * 0.38 },
          {
            fill: isLit
              ? canvas.tint(
                  canvas.colorAt(column + row),
                  0.62,
                  centre,
                  Math.hypot(tileWidth, size) / 2,
                )
              : canvas.quiet(centre, Math.hypot(tileWidth, size) / 2),
          },
        ),
      );
      column += isWide ? 2 : 1;
    }
  }

  return shapes;
};
