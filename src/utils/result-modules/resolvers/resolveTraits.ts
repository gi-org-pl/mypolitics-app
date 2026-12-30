import type { ModuleResolver } from "@/types/results";
import { getEarnedTraitIds } from "@/utils/result-modules/orientations/getEarnedTraitIds";
import { getShownOrientations } from "@/utils/result-modules/orientations/getShownOrientations";

// Traits shows every shown orientation of its record as the catalogue, and
// which of them the result earned, when it can tell. With no shown orientation
// left it is not drawn.
export const resolveTraits: ModuleResolver<"traits"> = (record, context) => {
  const traits = getShownOrientations(record.orientationIds, context);
  const earnedIds = getEarnedTraitIds(traits, context);

  return traits.length > 0
    ? { type: "traits", traits, ...(earnedIds ? { earnedIds } : {}) }
    : undefined;
};
