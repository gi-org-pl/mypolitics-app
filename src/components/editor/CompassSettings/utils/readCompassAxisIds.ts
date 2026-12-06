import type { ResultModuleDraft } from "@/types/quiz-draft";

import { COMPASS_AXIS_KINDS } from "../CompassSettings.constants";
import type {
  CompassAxisIds,
  CompassSettingsAxis,
} from "../CompassSettings.types";

// The axes a compass shows, as the result finds them: among the axes the
// module lists, the first of the horizontal compass kind is X and the first
// of the vertical one is Y. A listed axis of another kind is no side.
export const readCompassAxisIds = (
  module: Pick<ResultModuleDraft, "axisIds">,
  axes: readonly CompassSettingsAxis[],
): CompassAxisIds => {
  const find = (kind: string) =>
    module.axisIds.find(
      (id) => axes.find((axis) => axis.id === id)?.kind === kind,
    );

  return { x: find(COMPASS_AXIS_KINDS.x), y: find(COMPASS_AXIS_KINDS.y) };
};
