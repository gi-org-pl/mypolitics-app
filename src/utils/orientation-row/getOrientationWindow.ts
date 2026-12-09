// `length` items of a list that goes round, starting at `offset`, each with
// the place it has counted from the start of the list as its key, so that an
// item keeps its key while the window moves on by one. The offset may be
// below zero, for a row that moves the other way.
export const getOrientationWindow = <Item>(
  items: readonly Item[],
  offset: number,
  length: number,
): { item: Item; key: number }[] => {
  if (items.length === 0) return [];

  return Array.from({ length }, (_, place) => {
    const key = offset + place;
    const index = ((key % items.length) + items.length) % items.length;

    return { item: items[index] as Item, key };
  });
};
