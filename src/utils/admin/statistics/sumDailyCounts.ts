// The counts of several series added day by day, over the given number of
// days; the series are matched at their last day.
export const sumDailyCounts = (
  series: readonly (readonly number[])[],
  days: number,
): number[] =>
  Array.from({ length: days }, (_, index) =>
    series.reduce(
      (sum, counts) => sum + (counts[counts.length - days + index] ?? 0),
      0,
    ),
  );
