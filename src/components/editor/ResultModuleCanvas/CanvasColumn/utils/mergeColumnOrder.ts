// The order of every module after the modules of one column were reordered:
// the column's modules take the places its modules had, in their new order,
// and every other module keeps its place.
export const mergeColumnOrder = (
  orderedIds: readonly string[],
  columnIds: readonly string[],
): string[] => {
  const inColumn = new Set(columnIds);
  let next = 0;

  return orderedIds.map((id) => (inColumn.has(id) ? columnIds[next++] : id));
};
