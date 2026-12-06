import type {
  QuizBackgroundCanvas,
  QuizBackgroundPoint,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toLineData } from "@/utils/quiz-background/shapes/toLineData";
import { toPath } from "@/utils/quiz-background/shapes/toPath";

// The neighbours a node may be joined to: right, below and diagonally.
const NEIGHBOURS = [
  [1, 0],
  [0, 1],
  [1, 1],
] as const;

// Constellation: big nodes on a loose grid over the whole field, joined to
// their neighbours by thick links.
export const drawConstellation = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const spacing = 4.2 * unit;
  const columns = Math.ceil(width / spacing) + 1;
  const rows = Math.ceil(height / spacing) + 1;
  const nodes: QuizBackgroundPoint[] = [];
  const shapes: QuizBackgroundShape[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = column * spacing + (canvas.random() - 0.5) * spacing * 0.6;
      const y = row * spacing + (canvas.random() - 0.5) * spacing * 0.6;

      nodes.push({ x, y });
    }
  }

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const from = nodes[row * columns + column];

      for (const [right, down] of NEIGHBOURS) {
        const isInside = column + right < columns && row + down < rows;

        if (isInside && canvas.random() < 0.45) {
          const to = nodes[(row + down) * columns + column + right];
          const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };

          shapes.push(
            toPath(toLineData([from, to]), {
              stroke: canvas.quiet(
                middle,
                Math.hypot(to.x - from.x, to.y - from.y) / 2 + unit * 0.14,
              ),
              width: unit * 0.28,
            }),
          );
        }
      }
    }
  }

  for (const [index, node] of nodes.entries()) {
    const r = unit * (0.4 + canvas.random() * 0.45);

    shapes.push(
      toCircle(
        { ...node, r },
        { fill: canvas.tint(canvas.colorAt(index), 0.8, node, r) },
      ),
    );
  }

  return shapes;
};
