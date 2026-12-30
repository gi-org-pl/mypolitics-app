const DAY_MS = 24 * 60 * 60 * 1000;

// The day a count of the daily solves stands for: the last one is the day
// they end on.
export const getSolveDay = (to: string, index: number, days: number): Date =>
  new Date(Date.parse(to) - (days - 1 - index) * DAY_MS);
