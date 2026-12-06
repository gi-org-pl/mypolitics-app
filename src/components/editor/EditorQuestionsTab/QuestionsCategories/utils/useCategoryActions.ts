import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { addListItem } from "@/utils/quiz-draft/operations/addListItem";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import { setConfigValue } from "@/utils/quiz-draft/operations/setConfigValue";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";

// What the Kategorie panel changes in the draft, the names in the language
// the editor edits. A category deleted leaves its questions and axes
// without one.
export const useCategoryActions = () => {
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;

  return {
    rename: (categoryId: string, name: string) =>
      apply((each) =>
        setCopyValue(
          each,
          { entity: "category", id: categoryId },
          "name",
          lang,
          name,
        ),
      ),
    setHidden: (categoryId: string, isHidden: boolean) =>
      apply((each) =>
        setConfigValue(
          each,
          { entity: "category", id: categoryId },
          "hidden",
          isHidden,
        ),
      ),
    setImportance: (categoryId: string, importance: number) =>
      apply((each) =>
        setConfigValue(
          each,
          { entity: "category", id: categoryId },
          "importance",
          importance,
        ),
      ),
    remove: (categoryId: string) =>
      apply((each) => removeListItem(each, "categories", categoryId)),
    add: () =>
      apply((each) =>
        addListItem(each, "categories", {
          id: createDraftId(),
          config: [],
          copies: [{ key: "name", lang, value: "" }],
        }),
      ),
  };
};
