// Whether a list holds the same value twice.
export const hasDuplicates = <Item>(items: readonly Item[]): boolean =>
  new Set(items).size !== items.length;
