import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";

// The width of the pile, as the spread of a bell curve over the canvas.
const PILE_SPREAD = 0.18;

// Dot pile: columns of big dots across the whole width, piled into a curve
// that peaks under the focus.
export const drawDotpile = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, width, height } = canvas;
  const r = unit * 0.38;
  const step = r * 2.5;
  const columns = Math.ceil(width / step);
  const left = (width - columns * step) / 2 + step / 2;
  const tallest = Math.floor((height - unit * 0.6) / step);
  const peak = focus.x / width;
  const shapes: QuizBackgroundShape[] = [];

  for (let column = 0; column < columns; column += 1) {
    const x = left + column * step;
    const share = x / width;
    const count = Math.max(
      1,
      Math.round(
        Math.exp(-((share - peak) ** 2) / (2 * PILE_SPREAD * PILE_SPREAD)) *
          tallest *
          0.92,
      ),
    );

    for (let dot = 0; dot < count; dot += 1) {
      const point = { x, y: height - unit * 0.6 - dot * step };

      shapes.push(
        toCircle(
          { ...point, r },
          {
            fill: canvas.tint(
              canvas.colorAt(Math.floor(share * 4)),
              0.75,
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
