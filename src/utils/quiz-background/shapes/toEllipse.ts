import type {
  QuizBackgroundPaint,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { getPaintAttributes } from "./getPaintAttributes";

// An ellipse, turned about its centre by an angle in degrees.
export const toEllipse = (
  ellipse: { x: number; y: number; rx: number; ry: number; rotation: number },
  paint: QuizBackgroundPaint,
): QuizBackgroundShape => {
  const { attributes, color } = getPaintAttributes(paint);
  const x = roundToTenth(ellipse.x);
  const y = roundToTenth(ellipse.y);

  return {
    element: "ellipse",
    attributes: {
      cx: x,
      cy: y,
      rx: roundToTenth(ellipse.rx),
      ry: roundToTenth(ellipse.ry),
      transform: `rotate(${ellipse.rotation} ${x} ${y})`,
      ...attributes,
    },
    color,
  };
};
