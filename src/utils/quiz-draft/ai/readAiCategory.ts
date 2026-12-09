import type { AiReplyContext } from "@/types/ai-authoring";
import type { CategoryDraft } from "@/types/quiz-draft";

import { readAiItem } from "./readAiItem";
import { readAiKeys } from "./readAiKeys";
import { toNewAiId } from "./toNewAiId";

// A category of a reply as a category of the draft.
export const readAiCategory = (
  item: unknown,
  index: number,
  context: AiReplyContext,
): CategoryDraft | undefined => {
  const place = { list: "categories" as const, index };
  const category = readAiItem(item, place, context.problems);

  if (!category) return undefined;

  return {
    id: toNewAiId(category.id, context.ids.categories, context.createId),
    position: index,
    ...readAiKeys("category", category, place, context),
  };
};
