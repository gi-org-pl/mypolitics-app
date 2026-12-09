// Whether the items found in both lists stand in another order in the second
// one. Items that were added or taken out do not count: only a change of
// order among the items that stayed does.
export const isReordered = (
  previous: readonly string[],
  next: readonly string[],
): boolean => {
  const inNext = new Set(next);
  const inPrevious = new Set(previous);
  const kept = previous.filter((item) => inNext.has(item));
  const keptNext = next.filter((item) => inPrevious.has(item));

  return kept.some((item, index) => item !== keptNext[index]);
};
