import type { SceneRanking } from "@/types/module-scene";
import type { ResolvedModule, ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";

const hasValue = ({ value }: ResultEntry): boolean => isNumber(value);

// The ranking of a module, or its first category in which there is something
// to explain; null when there is no such. A result without a value is
// nothing to explain: the parties linked to an identity are only named, not
// counted.
export const getSceneRanking = (
  module: Extract<ResolvedModule, { type: "horizontal_bar" }>,
): SceneRanking | null => {
  const rankings: SceneRanking[] =
    "categories" in module
      ? module.categories.map(({ id, name, entries }) => ({
          entries,
          category: { id, name },
        }))
      : [{ entries: module.entries }];

  return rankings.find(({ entries }) => entries.some(hasValue)) ?? null;
};
