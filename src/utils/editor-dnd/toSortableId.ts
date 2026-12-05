// The id of a list item in the drag-and-drop layer: the item's own id
// prefixed with its list's, because one layer serves every list of the
// editor and its ids must not meet across lists.
export const toSortableId = (listId: string, itemId: string): string =>
  `${listId}:${itemId}`;
