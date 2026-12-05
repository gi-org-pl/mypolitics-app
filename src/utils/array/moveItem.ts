// The ids with one moved by `delta` places, kept inside the list. The same
// order comes back when the move would leave it or the id is not there.
export const moveItem = <Id>(
  ids: readonly Id[],
  id: Id,
  delta: number,
): Id[] => {
  const from = ids.indexOf(id);
  const to = Math.min(Math.max(from + delta, 0), ids.length - 1);
  const moved = [...ids];

  if (from === -1 || from === to) return moved;

  moved.splice(from, 1);
  moved.splice(to, 0, id);

  return moved;
};
