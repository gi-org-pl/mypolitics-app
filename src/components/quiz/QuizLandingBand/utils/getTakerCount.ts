// Below this many takers the count is not shown.
const SHOWN_FROM = 1000;

// The number of takers a chip shows: rounded down to whole thousands, and
// nothing below a thousand or when the count is unknown.
export const getTakerCount = (count?: number): number | undefined =>
  count === undefined || count < SHOWN_FROM
    ? undefined
    : Math.floor(count / SHOWN_FROM) * SHOWN_FROM;
