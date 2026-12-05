// The orientations of one axis end, cut to `limit` when the end holds more:
// the one the author chose to keep first, then the others in order. No limit
// means any number.
export const fitAxisSide = (
  ids: readonly string[],
  limit: number | undefined,
  kept?: string,
): string[] => {
  if (limit === undefined || ids.length <= limit) {
    return [...ids];
  }

  const first = kept && ids.includes(kept) ? [kept] : [];

  return [...first, ...ids.filter((id) => id !== kept)].slice(0, limit);
};
