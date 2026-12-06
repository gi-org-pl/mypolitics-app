import type { DraftList, QuizDraft } from "@/types/quiz-draft";
import { withPositions } from "@/utils/array/withPositions";

// Puts a list in the order of `ids` - what a list's "up" and "down" hand
// back; positions run from 0 again. Ids the list does not have are skipped,
// and items `ids` leaves out keep their order after the others.
export const setListOrder = (
  draft: QuizDraft,
  list: DraftList,
  ids: readonly string[],
): QuizDraft => {
  const items = draft[list] as { id: string; position: number }[];
  const ordered = [
    ...ids.flatMap((id) => items.filter((item) => item.id === id)),
    ...items.filter((item) => !ids.includes(item.id)),
  ];

  return {
    ...draft,
    [list]: withPositions(ordered),
  } as QuizDraft;
};
