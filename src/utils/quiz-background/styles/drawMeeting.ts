import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toPath } from "@/utils/quiz-background/shapes/toPath";

// Where the two trios of a cell stand, as shares of its width and height.
const LEFT_TRIO = [
  [0.18, 0.32],
  [0.1, 0.62],
  [0.28, 0.78],
] as const;
const RIGHT_TRIO = [
  [0.78, 0.26],
  [0.9, 0.55],
  [0.74, 0.74],
] as const;

// Meeting: pairs of trios across the canvas, each pair joined by thick
// arcs.
export const drawMeeting = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const across = Math.max(1, Math.round(width / (unit * 9)));
  const down = Math.max(1, Math.round(height / (unit * 5.5)));
  const cellWidth = width / across;
  const cellHeight = height / down;
  const arcs: QuizBackgroundShape[] = [];
  const people: QuizBackgroundShape[] = [];

  for (let row = 0; row < down; row += 1) {
    for (let column = 0; column < across; column += 1) {
      const place = ([x, y]: readonly [number, number]) => ({
        x: column * cellWidth + x * cellWidth,
        y: row * cellHeight + y * cellHeight,
      });

      for (let index = 0; index < 3; index += 1) {
        const from = place(LEFT_TRIO[index]);
        const to = place(RIGHT_TRIO[(index + 1 + column) % 3]);
        const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
        const peak = Math.min(from.y, to.y) - unit * 1.4;

        arcs.push(
          toPath(
            `M${roundToTenth(from.x)} ${roundToTenth(from.y)} Q${roundToTenth(middle.x)} ${roundToTenth(peak)} ${roundToTenth(to.x)} ${roundToTenth(to.y)}`,
            {
              stroke: canvas.tint(
                canvas.colorAt(index + 2 + column + row),
                0.36,
                middle,
                Math.hypot(to.x - from.x, to.y - from.y) / 2 + unit * 1.55,
              ),
              width: unit * 0.3,
            },
          ),
        );
      }

      for (const [trio, shift] of [
        [LEFT_TRIO, 0],
        [RIGHT_TRIO, 1],
      ] as const) {
        for (const spot of trio) {
          const point = place(spot);

          people.push(
            toCircle(
              { ...point, r: unit * 0.6 },
              {
                fill: canvas.tint(
                  canvas.colorAt(column + row + shift),
                  0.88,
                  point,
                  unit * 0.6,
                ),
              },
            ),
          );
        }
      }
    }
  }

  return [...arcs, ...people];
};
