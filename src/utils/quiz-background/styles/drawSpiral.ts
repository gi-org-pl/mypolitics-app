import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toPath } from "@/utils/quiz-background/shapes/toPath";
import { toSmoothPath } from "@/utils/quiz-background/shapes/toSmoothPath";

// Spiral of steps: growing discs on a smooth spiral that winds out from the
// focus past the edges.
export const drawSpiral = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, diagonal } = canvas;
  const steps: { x: number; y: number; r: number }[] = [];

  for (let index = 0; index < 60; index += 1) {
    const angle = index * 0.62 + 0.4;
    const reach = unit * (0.3 + index * 0.42);

    if (reach > diagonal) break;

    steps.push({
      x: focus.x + Math.cos(angle) * reach * 1.2,
      y: focus.y + Math.sin(angle) * reach,
      r: unit * Math.min(0.9, 0.3 + index * 0.05),
    });
  }

  return [
    toPath(toSmoothPath(steps), {
      stroke: canvas.quiet(focus, diagonal),
      width: unit * 0.22,
    }),
    ...steps.map((step, index) =>
      toCircle(step, {
        fill: canvas.tint(canvas.colorAt(index), 0.82, step, step.r),
      }),
    ),
  ];
};
