import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisSide, QuizDraft } from "@/types/quiz-draft";

import { fitAxisSide } from "./fitAxisSide";

// Changes the kind of an axis. When the new kind takes fewer orientations per
// side than an end holds, `keep` names the ones to keep (the screen asks);
// without it, the first ones stay. An unknown kind leaves the draft unchanged.
export const changeAxisKind = (
  draft: QuizDraft,
  axisId: string,
  kind: string,
  keep: Partial<Record<AxisSide, string>> = {},
): QuizDraft => {
  if (!Object.hasOwn(AXIS_KINDS, kind)) {
    return draft;
  }

  const limit = AXIS_KINDS[kind].sideLimit;
  return {
    ...draft,
    axes: draft.axes.map((axis) =>
      axis.id === axisId
        ? {
            ...axis,
            kind,
            sides: {
              start: fitAxisSide(axis.sides.start, limit, keep.start),
              end: fitAxisSide(axis.sides.end, limit, keep.end),
            },
          }
        : axis,
    ),
  };
};
