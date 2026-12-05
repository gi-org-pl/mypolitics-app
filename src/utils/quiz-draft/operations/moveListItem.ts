import type { DraftList, QuizDraft } from "@/types/quiz-draft";

import { withPositions } from "@/utils/array/withPositions";

// Moves an item of a list to `toIndex` (clamped to the list); positions run
// from 0 again. An unknown id leaves the draft unchanged.
export const moveListItem = (
  draft: QuizDraft,
  list: DraftList,
  id: string,
  toIndex: number,
): QuizDraft => {
  const items = [...(draft[list] as { id: string; position: number }[])];
  const from = items.findIndex((item) => item.id === id);

  if (from === -1) {
    return draft;
  }

  const [item] = items.splice(from, 1);

  items.splice(Math.max(0, Math.min(toIndex, items.length)), 0, item);

  return { ...draft, [list]: withPositions(items) } as QuizDraft;
};
