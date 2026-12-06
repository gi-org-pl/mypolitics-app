// The whole minutes to wait before the next try, from the seconds of the
// API's Retry-After: never less than one. Nothing when the API named none.
export const toRetryMinutes = (
  retryAfterSeconds: number | undefined,
): number | undefined =>
  retryAfterSeconds === undefined || !Number.isFinite(retryAfterSeconds)
    ? undefined
    : Math.max(1, Math.ceil(retryAfterSeconds / 60));
