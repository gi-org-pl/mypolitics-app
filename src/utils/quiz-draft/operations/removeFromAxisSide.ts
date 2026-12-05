import type { AxisSide, QuizDraft } from "@/types/quiz-draft";

// Takes an orientation off one end of an axis.
export const removeFromAxisSide = (
  draft: QuizDraft,
  axisId: string,
  side: AxisSide,
  orientationId: string,
): QuizDraft => ({
  ...draft,
  axes: draft.axes.map((axis) =>
    axis.id === axisId
      ? {
          ...axis,
          sides: {
            ...axis.sides,
            [side]: axis.sides[side].filter((id) => id !== orientationId),
          },
        }
      : axis,
  ),
});
