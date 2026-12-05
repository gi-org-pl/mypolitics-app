import type {
  QuizBackgroundPoint,
  QuizBackgroundRect,
} from "@/types/quiz-background";

// How far a point is from a rectangle: 0 inside it, the straight distance to
// its nearest edge or corner outside it, and infinitely far when there is no
// rectangle.
export const getDistanceToRect = (
  point: QuizBackgroundPoint,
  rect?: QuizBackgroundRect,
): number => {
  if (rect === undefined) return Number.POSITIVE_INFINITY;

  const dx = Math.max(rect.x - point.x, 0, point.x - (rect.x + rect.width));
  const dy = Math.max(rect.y - point.y, 0, point.y - (rect.y + rect.height));

  return Math.hypot(dx, dy);
};
