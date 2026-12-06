import type { QuizBackgroundPaint } from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

// The SVG attributes of a paint, and the one colour of the shape it paints.
// A line has round ends and joins, as every line of the brand.
export const getPaintAttributes = (
  paint: QuizBackgroundPaint,
): { attributes: Record<string, string | number>; color: string } => {
  if ("fill" in paint) {
    return {
      attributes: {
        fill: paint.fill,
        ...(paint.outline && {
          stroke: paint.outline.color,
          strokeWidth: roundToTenth(paint.outline.width),
        }),
      },
      color: paint.fill,
    };
  }

  return {
    attributes: {
      fill: "none",
      stroke: paint.stroke,
      strokeWidth: roundToTenth(paint.width),
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ...(paint.dashArray !== undefined && {
        strokeDasharray: paint.dashArray,
      }),
    },
    color: paint.stroke,
  };
};
