import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisSide, QuizDraft } from "@/types/quiz-draft";

// Puts an orientation at one end of an axis. On an axis whose kind takes one
// orientation per side, it replaces the one there; on a compass axis it is
// added to the stack. An orientation already on the other end, or one the
// draft does not have, leaves the draft unchanged.
export const addToAxisSide = (
  draft: QuizDraft,
  axisId: string,
  side: AxisSide,
  orientationId: string,
): QuizDraft => {
  if (!draft.orientations.some(({ id }) => id === orientationId)) {
    return draft;
  }

  const other: AxisSide = side === "start" ? "end" : "start";

  return {
    ...draft,
    axes: draft.axes.map((axis) => {
      if (axis.id !== axisId || axis.sides[other].includes(orientationId)) {
        return axis;
      }

      const limit = AXIS_KINDS[axis.kind]?.sideLimit;
      const current = axis.sides[side].filter((id) => id !== orientationId);
      const next = limit === 1 ? [orientationId] : [...current, orientationId];

      return { ...axis, sides: { ...axis.sides, [side]: next } };
    }),
  };
};
