// The time a quiz takes, in whole minutes, at least one; nothing when the
// API gives no time.
export const getFinishMinutes = (minutes?: number): number | undefined =>
  minutes === undefined || minutes <= 0
    ? undefined
    : Math.max(1, Math.round(minutes));
