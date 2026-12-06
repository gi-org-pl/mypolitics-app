import type {
  QuizBackgroundPaint,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { getPaintAttributes } from "./getPaintAttributes";

// A rounded box or bar.
export const toRect = (
  rect: { x: number; y: number; width: number; height: number; rx: number },
  paint: QuizBackgroundPaint,
): QuizBackgroundShape => {
  const { attributes, color } = getPaintAttributes(paint);

  return {
    element: "rect",
    attributes: {
      x: roundToTenth(rect.x),
      y: roundToTenth(rect.y),
      width: roundToTenth(rect.width),
      height: roundToTenth(rect.height),
      rx: roundToTenth(rect.rx),
      ...attributes,
    },
    color,
  };
};
