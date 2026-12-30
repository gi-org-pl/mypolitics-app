export const sumCounts = (counts: readonly number[]): number =>
  counts.reduce((sum, count) => sum + count, 0);
