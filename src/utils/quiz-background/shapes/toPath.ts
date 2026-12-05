import type {
  QuizBackgroundPaint,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { getPaintAttributes } from "./getPaintAttributes";

// A path - a line, a curve or a filled blob - whose data is already rounded.
export const toPath = (
  data: string,
  paint: QuizBackgroundPaint,
): QuizBackgroundShape => {
  const { attributes, color } = getPaintAttributes(paint);

  return { element: "path", attributes: { d: data, ...attributes }, color };
};
