// The item out of the category `categoryId`, or the item as it is when it is
// in another category or in none.
export const uncategorise = <Item extends { categoryId: string | null }>(
  item: Item,
  categoryId: string,
): Item =>
  item.categoryId === categoryId ? { ...item, categoryId: null } : item;
