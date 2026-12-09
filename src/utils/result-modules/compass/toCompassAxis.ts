import type { ResolutionContext, ResolvedCompassAxis } from "@/types/results";
import type { SurveyAxis } from "@/types/survey";
import { toResolvedAxis } from "@/utils/result-modules/axes/toResolvedAxis";

import { toCompassSideMembers } from "./toCompassSideMembers";

// An axis of the compass: drawn as any axis (`toResolvedAxis`), and with the
// shown orientations of each side, which the compass lists to explain what
// moves the taker towards that side. Nothing where the axis cannot be drawn.
export const toCompassAxis = (
  axis: SurveyAxis,
  context: Pick<ResolutionContext, "survey" | "result" | "gender">,
): ResolvedCompassAxis | undefined => {
  const resolved = toResolvedAxis(axis, context);

  return (
    resolved && {
      ...resolved,
      members: {
        start: toCompassSideMembers(axis.negativeOrientationIds, context),
        end: toCompassSideMembers(axis.positiveOrientationIds, context),
      },
    }
  );
};
