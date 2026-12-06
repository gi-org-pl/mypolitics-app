import type {
  QuizBackgroundPaint,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { getPaintAttributes } from "./getPaintAttributes";

// A disc, or a ring when it is painted as a line.
export const toCircle = (
  circle: { x: number; y: number; r: number },
  paint: QuizBackgroundPaint,
): QuizBackgroundShape => {
  const { attributes, color } = getPaintAttributes(paint);

  return {
    element: "circle",
    attributes: {
      cx: roundToTenth(circle.x),
      cy: roundToTenth(circle.y),
      r: roundToTenth(circle.r),
      ...attributes,
    },
    color,
  };
};
