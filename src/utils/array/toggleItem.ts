// The list with the item taken out when it is in it, and added at the end
// when it is not.
export const toggleItem = <Item>(list: readonly Item[], item: Item): Item[] =>
  list.includes(item)
    ? list.filter((value) => value !== item)
    : [...list, item];
