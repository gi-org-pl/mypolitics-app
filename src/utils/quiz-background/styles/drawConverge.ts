import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toLineData } from "@/utils/quiz-background/shapes/toLineData";
import { toPath } from "@/utils/quiz-background/shapes/toPath";

// Converging answers: fat capsules from every edge pointing into one big disc
// at the focus.
export const drawConverge = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, diagonal } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.round(10 + diagonal / (unit * 12));

  for (let index = 0; index < count; index += 1) {
    const angle =
      (index / count) * Math.PI * 2 + (canvas.random() - 0.5) * 0.25;
    let distance = unit * 2.6;
    let piece = 0;

    while (distance < diagonal && piece < 6) {
      const length = unit * (1.4 + canvas.random() * 2.2);
      const from = {
        x: focus.x + Math.cos(angle) * distance,
        y: focus.y + Math.sin(angle) * distance,
      };
      const to = {
        x: focus.x + Math.cos(angle) * (distance + length),
        y: focus.y + Math.sin(angle) * (distance + length),
      };
      const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };

      shapes.push(
        toPath(toLineData([to, from]), {
          stroke: canvas.tint(
            canvas.colorAt(index),
            0.5 - piece * 0.06,
            middle,
            length / 2 + unit * 0.35,
          ),
          width: unit * 0.7,
        }),
      );
      distance += length + unit * 1.1;
      piece += 1;
    }
  }

  shapes.push(
    toCircle(
      { ...focus, r: unit * 1.6 },
      { fill: canvas.tint(canvas.colorAt(0), 0.85, focus, unit * 1.6) },
    ),
  );

  return shapes;
};
