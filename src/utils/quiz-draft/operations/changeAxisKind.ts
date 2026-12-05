import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisSide, QuizDraft } from "@/types/quiz-draft";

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
  const fit = (ids: string[], kept?: string): string[] => {
    if (limit === undefined || ids.length <= limit) {
      return ids;
    }

    const first = kept && ids.includes(kept) ? [kept] : [];

    return [...first, ...ids.filter((id) => id !== kept)].slice(0, limit);
  };

  return {
    ...draft,
    axes: draft.axes.map((axis) =>
      axis.id === axisId
        ? {
            ...axis,
            kind,
            sides: {
              start: fit(axis.sides.start, keep.start),
              end: fit(axis.sides.end, keep.end),
            },
          }
        : axis,
    ),
  };
};
