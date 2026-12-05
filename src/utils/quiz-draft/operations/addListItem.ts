import type { DraftList, DraftListItem, QuizDraft } from "@/types/quiz-draft";

// Adds an orientation, category, question, axis or result module at the end
// of its list, or at `index` when given.
export const addListItem = <List extends DraftList>(
  draft: QuizDraft,
  list: List,
  item: Omit<DraftListItem<List>, "position">,
  index?: number,
): QuizDraft => {
  const items = [...draft[list]] as DraftListItem<List>[];
  const at =
    index === undefined
      ? items.length
      : Math.max(0, Math.min(index, items.length));

  items.splice(at, 0, { ...item, position: at } as DraftListItem<List>);

  return {
    ...draft,
    [list]: items.map((each, position) => ({ ...each, position })),
  };
};
