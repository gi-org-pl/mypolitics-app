import type { CompassSideMember, ResolutionContext } from "@/types/results";
import { getShownOrientations } from "@/utils/result-modules/orientations/getShownOrientations";
import { getScoreValue } from "@/utils/running-state/scores/getScoreValue";
import { getSideTotal } from "@/utils/running-state/scores/getSideTotal";

// Every shown orientation of a side of a compass axis, in the order listed,
// with the taker's own score for it and its pull: its points over the
// maximum of the whole side, hidden orientations included, so that the
// pulls of a side add up to the value its bar shows.
export const toCompassSideMembers = (
  orientationIds: readonly string[],
  context: Pick<ResolutionContext, "survey" | "result" | "gender">,
): CompassSideMember[] => {
  const { scores } = context.result;
  const { maximum } = getSideTotal(scores, orientationIds);

  return getShownOrientations(orientationIds, context).map((orientation) => {
    const score = Object.hasOwn(scores, orientation.id)
      ? scores[orientation.id]
      : undefined;
    const value = score && getScoreValue(score);
    const pull =
      maximum > 0 ? ((score?.points ?? 0) / maximum) * 100 : undefined;

    return {
      orientation,
      ...(value === undefined ? {} : { value }),
      ...(pull === undefined ? {} : { pull }),
    };
  });
};
