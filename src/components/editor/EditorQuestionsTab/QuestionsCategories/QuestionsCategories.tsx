import { CategoriesPanel } from "@/components/editor/CategoriesPanel/CategoriesPanel";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";

import type { QuestionsCategoriesProps } from "./QuestionsCategories.types";
import { toCategoriesPanelItems } from "./utils/toCategoriesPanelItems";
import { useCategoryActions } from "./utils/useCategoryActions";

// The Kategorie panel of Pytania on the quiz's categories: in the place of
// the orientations on a computer, staying in view while the list scrolls; a
// full-screen sheet on a phone.
export const QuestionsCategories = ({ onClose }: QuestionsCategoriesProps) => {
  const { draft } = useEditorDraft();
  const actions = useCategoryActions();

  return (
    <div className="md:sticky md:top-4 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto md:rounded-2xl">
      <CategoriesPanel
        categories={toCategoriesPanelItems(draft)}
        onRename={actions.rename}
        onHiddenChange={actions.setHidden}
        onImportanceChange={actions.setImportance}
        onDelete={actions.remove}
        onAdd={actions.add}
        onClose={onClose}
      />
    </div>
  );
};
