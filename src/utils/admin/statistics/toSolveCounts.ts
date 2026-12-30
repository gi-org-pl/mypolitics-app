import type { SolveCounts } from "@/types/admin-statistics";

import { sumCounts } from "./sumCounts";

// The solves of the last month, week and day, taken from the days themselves
// so they always agree with the chart, beside the solves of all time.
export const toSolveCounts = (
  counts: readonly number[],
  total?: number,
): SolveCounts => ({
  total,
  month: sumCounts(counts.slice(-30)),
  week: sumCounts(counts.slice(-7)),
  day: sumCounts(counts.slice(-1)),
});
