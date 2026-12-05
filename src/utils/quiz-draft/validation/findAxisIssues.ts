import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisDraft, QuizDraftIssue } from "@/types/quiz-draft";

// An axis is incomplete when one of its ends is empty, or holds more
// orientations than its kind takes (a regular axis: one per end).
export const findAxisIssues = (axis: AxisDraft): QuizDraftIssue[] => {
  const limit = AXIS_KINDS[axis.kind]?.sideLimit;
  const isIncomplete = [axis.sides.start, axis.sides.end].some(
    (side) => side.length === 0 || (limit !== undefined && side.length > limit),
  );

  return isIncomplete
    ? [{ code: "axis.side", tab: "basics", entityId: axis.id, blocking: true }]
    : [];
};
