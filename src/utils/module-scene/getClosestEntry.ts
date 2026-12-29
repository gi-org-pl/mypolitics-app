import type { ResultEntry } from "@/types/results";
import { getRankedValue } from "@/utils/results/getRankedValue";

const ABSENT_RANK = -1;

const getRank = (entry: ResultEntry): number =>
  getRankedValue(entry) ?? ABSENT_RANK;

// The entry a result is closest to: the one with the highest value, the
// first of them when several share it, as in the ranking of the module.
export const getClosestEntry = (entries: readonly ResultEntry[]): ResultEntry =>
  entries.reduce((closest, entry) =>
    getRank(entry) > getRank(closest) ? entry : closest,
  );
