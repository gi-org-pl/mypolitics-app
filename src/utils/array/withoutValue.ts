// The list without every occurrence of a value.
export const withoutValue = <Item>(
  items: readonly Item[],
  value: Item,
): Item[] => items.filter((item) => item !== value);
