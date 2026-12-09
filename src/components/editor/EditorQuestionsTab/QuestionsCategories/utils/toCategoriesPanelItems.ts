import type { CategoriesPanelItem } from "@/components/editor/CategoriesPanel/CategoriesPanel.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The categories of the draft in their order, as the Kategorie panel shows
// them: the name in the language the editor edits, how many questions and
// axes are in each, whether it is hidden and its importance.
export const toCategoriesPanelItems = (
  draft: QuizDraft,
): CategoriesPanelItem[] => {
  const lang = draft.languages.default;

  return [...draft.categories]
    .sort((a, b) => a.position - b.position)
    .map(({ id, config, copies }) => {
      const importance = readConfig("category", config, "importance");

      return {
        id,
        name: readCopy(copies, "name", lang, lang) ?? "",
        questionCount: draft.questions.filter(
          ({ categoryId }) => categoryId === id,
        ).length,
        axisCount: draft.axes.filter(({ categoryId }) => categoryId === id)
          .length,
        isHidden: readConfig("category", config, "hidden") === true,
        importance: typeof importance === "number" ? importance : 1,
      };
    });
};
