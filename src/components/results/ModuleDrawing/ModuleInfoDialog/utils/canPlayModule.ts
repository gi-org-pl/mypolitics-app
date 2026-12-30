import type { DrawnModuleType, ResolvedModule } from "@/types/results";
import { getSceneRanking } from "@/utils/module-scene/ranking/getSceneRanking";
import { isNumber } from "@/utils/number/isNumber";
import { getModulePosition } from "@/utils/results/compass/getModulePosition";
import { hasBothValues } from "@/utils/results/hasBothValues";

import type { ResolvedModuleOf } from "../../ModuleDrawing.types";

// What the scene of each type cannot do without: the person's own values. A
// type that is not here can always be played.
const CHECKS: {
  [Type in DrawnModuleType]?: (module: ResolvedModuleOf<Type>) => boolean;
} = {
  nolan_chart: (module) => getModulePosition(module) !== null,
  double_axis: ({ axis }) => hasBothValues(axis),
  multi_axis: ({ groups }) =>
    groups.some(({ axes }) => axes.some(hasBothValues)),
  single_axis: ({ entry }) => isNumber(entry.value),
  archetype: ({ entries }) => entries.some(({ value }) => isNumber(value)),
  horizontal_bar: (module) => getSceneRanking(module) !== null,
  traits: ({ traits, earnedIds }) => traits.length > 0 && Boolean(earnedIds),
};

// Whether a module has what its scene is played with. One without values,
// such as a list of parties that are only linked to the result, is explained
// in words: a scene would have to make the values up.
export const canPlayModule = (module: ResolvedModule): boolean => {
  const check = CHECKS[module.type] as
    | ((module: ResolvedModule) => boolean)
    | undefined;

  return check?.(module) ?? true;
};
