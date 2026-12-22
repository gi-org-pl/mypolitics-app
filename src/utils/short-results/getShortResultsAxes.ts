import { SHORT_RESULTS_AXES_MAX } from "@/constants/short-results";
import type { ResolvedModule } from "@/types/results";
import type { ShortResults, ShortResultsAxis } from "@/types/short-results";
import { isNumber } from "@/utils/number/isNumber";

import { getModuleAxes } from "./getModuleAxes";
import { limitAxes } from "./limitAxes";

const hasValue = ({ start, end }: ShortResultsAxis): boolean =>
  isNumber(start.value) || isNumber(end?.value);

// The bars of the card: those of every module that has axes, in the order of
// the result. An axis is shown once - the two of the compass stand beside
// it - and one without a value is left out.
export const getShortResultsAxes = (
  modules: readonly ResolvedModule[],
  position?: ShortResults["position"],
): ShortResultsAxis[] => {
  const shownIds = new Set(
    position ? [position.horizontal.id, position.vertical.id] : [],
  );

  const axes = modules.flatMap(getModuleAxes).filter((axis) => {
    if (!hasValue(axis) || shownIds.has(axis.id)) return false;

    shownIds.add(axis.id);

    return true;
  });

  return limitAxes(axes, SHORT_RESULTS_AXES_MAX);
};
