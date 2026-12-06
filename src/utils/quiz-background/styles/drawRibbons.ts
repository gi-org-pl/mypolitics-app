import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { toPath } from "@/utils/quiz-background/shapes/toPath";

// Ribbons: broad smooth ribbons crossing the whole width, as many as the
// height takes.
export const drawRibbons = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.max(3, Math.round(height / (unit * 2.6)));

  for (let index = 0; index < count; index += 1) {
    const start =
      ((index + 0.5) / count) * height + (canvas.random() - 0.5) * unit * 2;
    const end =
      ((index + 0.5 + (canvas.random() - 0.5) * 1.6) / count) * height;
    const data = `M${roundToTenth(-unit * 2)} ${roundToTenth(start)} C${roundToTenth(width * 0.4)} ${roundToTenth(start)} ${roundToTenth(width * 0.6)} ${roundToTenth(end)} ${roundToTenth(width + unit * 2)} ${roundToTenth(end)}`;
    const stroke = canvas.tint(
      canvas.colorAt(index),
      0.5,
      { x: width / 2, y: (start + end) / 2 },
      Math.hypot(width / 2 + unit * 2, (end - start) / 2) + unit * 0.65,
    );

    shapes.push(
      toPath(data, { stroke, width: unit * (0.8 + canvas.random() * 0.5) }),
    );
  }

  return shapes;
};
