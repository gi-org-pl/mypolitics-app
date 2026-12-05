import type { LegacyAxis } from "@/services/api/schemas/legacyQuiz";
import type { BundleAxis } from "@/services/api/schemas/quizBundle";
import { toMockId } from "@/services/api/utils/mock/toMockId";

import { toBundleText } from "./toBundleText";

const DEFAULT_AXIS_TYPE = "axis";

// An axis of the old site as the API takes it, with its own identifier, or
// nothing when the quiz lacks one of its poles. The old site drew
// `positiveOrientations` on the left and the app draws `negativeOrientations`
// at the start, so the poles change sides: the left pole stays on the left.
// An axis with no name of its own is named after its poles, left first, as
// the API names the axes of the identity quiz; the API needs a description
// too, so an axis with none is described by its name.
export const toBundleAxis = (
  axis: LegacyAxis,
  namesById: ReadonlyMap<string, string | undefined>,
): BundleAxis | undefined => {
  const leftId = toMockId(axis.positiveOrientations);
  const rightId = toMockId(axis.negativeOrientations);
  const leftName = namesById.get(leftId);
  const rightName = namesById.get(rightId);

  if (leftName === undefined || rightName === undefined) return undefined;

  const name = toBundleText(axis.name)?.pl ?? `${leftName}-${rightName}`;

  return {
    id: toMockId(axis.id),
    name,
    description: toBundleText(axis.description)?.pl ?? name,
    type:
      axis.type === "compass_x_axis" || axis.type === "compass_y_axis"
        ? axis.type
        : DEFAULT_AXIS_TYPE,
    positiveOrientations: [rightId],
    negativeOrientations: [leftId],
  };
};
