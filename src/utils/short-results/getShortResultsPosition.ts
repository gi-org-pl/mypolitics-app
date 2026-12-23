import type { ResolvedModule } from "@/types/results";
import type { ShortResults } from "@/types/short-results";
import { getModulePosition } from "@/utils/results/compass/getModulePosition";

// The compass the card draws: the first one of the quiz that places the
// taker. A compass without values has nothing to show.
export const getShortResultsPosition = (
  modules: readonly ResolvedModule[],
): ShortResults["position"] =>
  modules
    .filter((module) => module.type === "nolan_chart")
    .find((module) => getModulePosition(module) !== null);
