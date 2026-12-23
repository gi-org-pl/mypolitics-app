import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { hasDuplicates } from "@/utils/array/hasDuplicates";

// An axis is incomplete when one of its ends is empty or holds more
// orientations than its kind takes (a regular axis: one per end), or when an
// orientation is on it twice, which the API refuses.
export const findAxisIssues = (axis: AxisDraft): QuizDraftIssue[] => {
  const limit = AXIS_KINDS[axis.kind]?.sideLimit;
  const { start, end } = axis.sides;
  const isIncomplete =
    hasDuplicates([...start, ...end]) ||
    [start, end].some(
      (side) =>
        side.length === 0 || (limit !== undefined && side.length > limit),
    );

  return isIncomplete
    ? [{ code: "axis.side", tab: "basics", entityId: axis.id, blocking: true }]
    : [];
};
