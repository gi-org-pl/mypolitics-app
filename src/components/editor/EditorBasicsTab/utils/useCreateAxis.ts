import type { NewAxisInput } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { useNewEntityFocus } from "@/utils/editor/useNewEntityFocus";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { addAxis } from "@/utils/quiz-draft/operations/addAxis";

// Creates an axis from what the outline axis was given and puts the focus in
// the new axis's title, at its end, as soon as the row is on the page - so
// a title begun in the outline goes on being typed in the new axis.
export const useCreateAxis = () => {
  const { draft, apply } = useEditorDraft();
  const focusWhenShown = useNewEntityFocus(draft.axes.map(({ id }) => id));

  return (input: NewAxisInput) => {
    const id = createDraftId();

    apply((each) => addAxis(each, id, input));
    focusWhenShown(id);
  };
};
