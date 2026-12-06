// The item a reorder of a list moved and the one whose place it took, from
// the order before and after - what "up", "down" and the keyboard hand back
// as a whole new order. None when the order is the same.
export const findMovedItem = (
  previous: readonly string[],
  next: readonly string[],
): { id: string; overId: string } | null => {
  const first = previous.findIndex((id, index) => next[index] !== id);

  if (first === -1) return null;

  const last =
    previous.length -
    1 -
    [...previous]
      .reverse()
      .findIndex((id, index) => next[previous.length - 1 - index] !== id);

  return next[first] === previous[last]
    ? { id: previous[last], overId: previous[first] }
    : { id: previous[first], overId: previous[last] };
};
