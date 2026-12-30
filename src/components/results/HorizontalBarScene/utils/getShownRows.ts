import { MAX_RANKING_ROWS } from "@/constants/module-scene";
import type { RankedResult } from "@/types/module-scene";
import type { ResultEntry } from "@/types/results";

// The rows of a ranking a scene has room for: the first ones, and the picked
// one under them when it stands lower. The bars have the given part of their
// percents.
export const getShownRows = (
  results: readonly RankedResult[],
  pickedId: string,
  progress: number,
): ResultEntry[] => {
  const first = results.slice(0, MAX_RANKING_ROWS);
  const lower = results
    .slice(MAX_RANKING_ROWS)
    .find(({ orientation }) => orientation.id === pickedId);
  const shown = lower ? [...first.slice(0, -1), lower] : first;

  return shown.map(({ orientation, name, value }) => ({
    orientation: { ...orientation, name },
    value: value * progress,
  }));
};
