import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisSide, QuizDraft } from "@/types/quiz-draft";

import { fitAxisSide } from "./fitAxisSide";

// Puts the whole list of one end of an axis at once - what a picker of the
// end hands back. Orientations the draft does not have, ones standing at the
// other end and repeats are left out; a regular end keeps the first one.
export const setAxisSide = (
  draft: QuizDraft,
  axisId: string,
  side: AxisSide,
  orientationIds: readonly string[],
): QuizDraft => {
  const known = new Set(draft.orientations.map(({ id }) => id));
  const other: AxisSide = side === "start" ? "end" : "start";

  return {
    ...draft,
    axes: draft.axes.map((axis) => {
      if (axis.id !== axisId) return axis;

      const ids = [...new Set(orientationIds)].filter(
        (id) => known.has(id) && !axis.sides[other].includes(id),
      );

      return {
        ...axis,
        sides: {
          ...axis.sides,
          [side]: fitAxisSide(ids, AXIS_KINDS[axis.kind]?.sideLimit),
        },
      };
    }),
  };
};
