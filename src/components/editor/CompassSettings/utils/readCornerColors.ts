import {
  COLOR_KEY_PREFIX,
  DEFAULT_COMPASS_QUADRANTS,
} from "@/constants/results";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { NolanQuadrantKey } from "@/types/results";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";

import { COMPASS_CORNERS } from "../CompassSettings.constants";

// The colour of each corner of the map as the result paints it: the one the
// module sets, or the colour a compass has when it sets none.
export const readCornerColors = (
  module: Pick<ResultModuleDraft, "values">,
): Record<NolanQuadrantKey, string> =>
  Object.fromEntries(
    COMPASS_CORNERS.map(({ key }) => {
      const saved = findModuleValue(module, `${COLOR_KEY_PREFIX}${key}`);
      const color = getSafeColor(typeof saved === "string" ? saved : undefined);

      return [key, color ?? DEFAULT_COMPASS_QUADRANTS[key].color];
    }),
  ) as Record<NolanQuadrantKey, string>;
