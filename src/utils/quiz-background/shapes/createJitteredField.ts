import type {
  QuizBackgroundCanvas,
  QuizBackgroundPoint,
} from "@/types/quiz-background";

// Points on a grid over the whole canvas and a little beyond its edges, each
// moved at random by up to the jitter share of the spacing; the spacing is
// in units.
export const createJitteredField = (
  canvas: QuizBackgroundCanvas,
  spacing: number,
  jitter = 0.35,
): QuizBackgroundPoint[] => {
  const points: QuizBackgroundPoint[] = [];
  const step = spacing * canvas.unit;

  for (let y = -step * 0.3; y < canvas.height + step * 0.5; y += step) {
    for (let x = -step * 0.3; x < canvas.width + step * 0.5; x += step) {
      points.push({
        x: x + (canvas.random() - 0.5) * step * jitter * 2,
        y: y + (canvas.random() - 0.5) * step * jitter * 2,
      });
    }
  }

  return points;
};
