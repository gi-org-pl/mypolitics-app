import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";

// Cells: big round cells packed over the whole canvas, none touching
// another.
export const drawCells = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const cells: { x: number; y: number; r: number }[] = [];
  const target = Math.round((width * height) / (unit * unit * 9));

  for (
    let tries = 0;
    tries < target * 60 && cells.length < target;
    tries += 1
  ) {
    const x = canvas.random() * width;
    const y = canvas.random() * height;
    let r = unit * (0.7 + canvas.random() * 1.6);

    for (const cell of cells) {
      r = Math.min(r, Math.hypot(x - cell.x, y - cell.y) - cell.r - unit * 0.3);
    }

    if (r >= unit * 0.6) cells.push({ x, y, r });
  }

  return cells.map((cell, index) =>
    toCircle(cell, {
      fill: canvas.tint(
        canvas.colorAt(index),
        cell.r > unit * 1.3 ? 0.55 : 0.4,
        cell,
        cell.r,
      ),
    }),
  );
};
