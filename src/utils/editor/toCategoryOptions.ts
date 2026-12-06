import type { CategoryOption } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The categories of the draft in their order, as a category menu offers them.
export const toCategoryOptions = (draft: QuizDraft): CategoryOption[] => {
  const lang = draft.languages.default;

  return [...draft.categories]
    .sort((a, b) => a.position - b.position)
    .map(({ id, copies }) => ({
      id,
      name: readCopy(copies, "name", lang, lang) ?? "",
    }));
};
