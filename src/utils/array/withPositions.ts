// The items numbered 0, 1, 2 ... in the order they are given.
export const withPositions = <Item extends { position: number }>(
  items: readonly Item[],
): Item[] => items.map((item, position) => ({ ...item, position }));
