import type { QuizDraftNotice } from "@/types/quiz-draft";

// Items sorted by position (ties keep their order) and numbered from 0. When
// they were not already 0, 1, 2 ... in that order, a notice says where.
export const renumberByPosition = <Item extends { position: number }>(
  items: readonly Item[],
  path: string,
  notices: QuizDraftNotice[],
): Item[] => {
  const sorted = items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => a.item.position - b.item.position || a.index - b.index)
    .map(({ item }) => item);

  if (sorted.every((item, index) => item.position === index)) {
    return sorted;
  }

  notices.push({ code: "positions-renumbered", path });

  return sorted.map((item, index) => ({ ...item, position: index }));
};
