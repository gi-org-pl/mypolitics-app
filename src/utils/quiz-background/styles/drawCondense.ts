import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { createJitteredField } from "@/utils/quiz-background/shapes/createJitteredField";
import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toPath } from "@/utils/quiz-background/shapes/toPath";
import { toSmoothPath } from "@/utils/quiz-background/shapes/toSmoothPath";

// Emerging shape: discs across the whole field, growing and gathering
// towards a soft blob at the focus.
export const drawCondense = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, width, height } = canvas;
  const radius = Math.min(width, height) * 0.32;
  const outline = Array.from({ length: 6 }, (_, index) => {
    const angle = (index / 6) * Math.PI * 2;
    const reach = radius * (0.85 + canvas.random() * 0.3);

    return {
      x: focus.x + Math.cos(angle) * reach * 1.25,
      y: focus.y + Math.sin(angle) * reach,
    };
  });
  const shapes: QuizBackgroundShape[] = [
    toPath(
      `${toSmoothPath([outline[5], ...outline, outline[0], outline[1]])}Z`,
      { fill: canvas.quiet(focus, radius * 1.45) },
    ),
  ];

  for (const [index, point] of createJitteredField(canvas, 4).entries()) {
    const distance =
      Math.hypot((point.x - focus.x) / 1.25, point.y - focus.y) / radius;
    const r = unit * Math.max(0.38, 0.8 - distance * 0.15);

    if (distance > 0.25) {
      shapes.push(
        toCircle(
          { ...point, r },
          {
            fill: canvas.tint(
              canvas.colorAt(index),
              Math.max(0.18, 0.75 - distance * 0.18),
              point,
              r,
            ),
          },
        ),
      );
    }
  }

  shapes.push(
    toCircle(
      { ...focus, r: unit * 1.1 },
      { fill: canvas.tint(canvas.colorAt(0), 0.85, focus, unit * 1.1) },
    ),
  );

  return shapes;
};
