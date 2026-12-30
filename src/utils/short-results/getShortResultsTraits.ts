import { SHORT_RESULTS_TRAITS_MAX } from "@/constants/short-results";
import type { Orientation } from "@/types/orientation";
import type { ResolvedModule } from "@/types/results";
import { toSingleLine } from "@/utils/text/toSingleLine";

// The traits the taker earned that have a name, each once, in the order of
// the result.
export const getShortResultsTraits = (
  modules: readonly ResolvedModule[],
): Orientation[] => {
  const traits = new Map<string, Orientation>();

  for (const module of modules) {
    if (module.type !== "traits") continue;

    for (const trait of module.traits) {
      if (module.earnedIds?.includes(trait.id) && toSingleLine(trait.name)) {
        traits.set(trait.id, trait);
      }
    }
  }

  return [...traits.values()].slice(0, SHORT_RESULTS_TRAITS_MAX);
};
