import type { LegacyAxis } from "@/services/api/schemas/legacyQuiz";
import type { MockAxisReply } from "@/types/quiz-mock";

import { toMockId } from "./toMockId";
import { toPolishText } from "./toPolishText";

const DEFAULT_AXIS_TYPE = "axis";

// An axis of the old site. The old site drew `positiveOrientations` on the
// left and the app draws `negativeOrientations` at the start, so the poles
// change sides: the left pole stays on the left. An axis with no name of its
// own is named after its poles, left first, as the API names the axes of the
// identity quiz.
export const toMockAxis = (
  axis: LegacyAxis,
  namesById: ReadonlyMap<string, string | null>,
): MockAxisReply => {
  const leftId = toMockId(axis.positiveOrientations);
  const rightId = toMockId(axis.negativeOrientations);
  const leftName = namesById.get(leftId);
  const rightName = namesById.get(rightId);

  return {
    id: toMockId(axis.id),
    name:
      toPolishText(axis.name) ??
      (leftName && rightName ? `${leftName}-${rightName}` : null),
    type: axis.type || DEFAULT_AXIS_TYPE,
    description: toPolishText(axis.description),
    positiveOrientations: [rightId],
    negativeOrientations: [leftId],
  };
};
