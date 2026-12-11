// A copy of an item without its `id`, such as the body of a request that
// names the item in its path. The item itself is left as it is.
export const withoutId = <T extends { id: string }>(item: T): Omit<T, "id"> =>
  Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== "id"),
  ) as Omit<T, "id">;
