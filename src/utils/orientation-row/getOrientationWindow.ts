// `length` items of a list that goes round, starting at `offset`, each with
// the place it has counted from the start of the list as its key, so that an
// item keeps its key while the window moves on by one.
export const getOrientationWindow = <Item>(
  items: readonly Item[],
  offset: number,
  length: number,
): { item: Item; key: number }[] => {
  if (items.length === 0) return [];

  return Array.from({ length }, (_, index) => {
    const key = offset + index;

    return { item: items[key % items.length] as Item, key };
  });
};
