import type { DraftEntityRef, QuizDraft } from "@/types/quiz-draft";

import { updateEntityKeys } from "./updateEntityKeys";

// Removes a setting of an entity, so that it reads as its key's default.
export const removeConfigValue = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  key: string,
): QuizDraft =>
  updateEntityKeys(draft, ref, (lists) => ({
    ...lists,
    config: lists.config.filter((pair) => pair.key !== key),
  }));
