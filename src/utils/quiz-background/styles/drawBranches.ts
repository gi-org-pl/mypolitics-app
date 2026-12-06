import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toPath } from "@/utils/quiz-background/shapes/toPath";

// Branching paths: a tree that spans the whole width, splitting until it
// fills the height; one route through it is lit and drawn on top.
export const drawBranches = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { unit, width, height } = canvas;
  const back: QuizBackgroundShape[] = [];
  const top: QuizBackgroundShape[] = [];
  const levels = Math.max(3, Math.min(4, Math.round(width / (unit * 7))));
  const step = width / levels;
  const lineWidth = unit * 0.42;
  const lit = Math.floor(canvas.random() * 64);

  const walk = (
    x: number,
    y: number,
    depth: number,
    spread: number,
    isOnRoute: boolean,
  ) => {
    if (depth === levels) return;

    for (const [side, direction] of [-1, 1].entries()) {
      const next = { x: x + step, y: y + direction * spread };
      const middle = { x: (x + next.x) / 2, y: (y + next.y) / 2 };
      const reach = Math.hypot(step, spread) / 2 + lineWidth / 2;
      const nodeRadius =
        unit * (isOnRoute && ((lit >> depth) & 1) === side ? 0.55 : 0.4);
      const isLit = isOnRoute && ((lit >> depth) & 1) === side;
      const data = `M${roundToTenth(x)} ${roundToTenth(y)} C${roundToTenth(x + step * 0.55)} ${roundToTenth(y)} ${roundToTenth(next.x - step * 0.55)} ${roundToTenth(next.y)} ${roundToTenth(next.x)} ${roundToTenth(next.y)}`;
      const segment = toPath(data, {
        stroke: isLit
          ? canvas.tint(canvas.colorAt(depth), 0.8, middle, reach)
          : canvas.quiet(middle, reach),
        width: lineWidth,
      });
      const node = toCircle(
        { ...next, r: nodeRadius },
        {
          fill: isLit
            ? canvas.tint(canvas.colorAt(depth), 0.85, next, nodeRadius)
            : canvas.muted(next, nodeRadius),
        },
      );

      (isLit ? top : back).push(segment, node);
      walk(next.x, next.y, depth + 1, spread / 2, isLit);
    }
  };

  walk(-step * 0.3, height / 2, 0, height * 0.27, true);

  return [...back, ...top];
};
