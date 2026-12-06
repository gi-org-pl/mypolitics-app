import { useEffect, useState } from "react";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import type { NewAxisInput } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { addAxis } from "@/utils/quiz-draft/operations/addAxis";

// Creates an axis from what the outline axis was given and puts the focus in
// the new axis's title, at its end, as soon as the row is on the page - so
// a title begun in the outline goes on being typed in the new axis.
export const useCreateAxis = () => {
  const { draft, apply } = useEditorDraft();
  const [focusId, setFocusId] = useState<string | null>(null);

  useEffect(() => {
    if (focusId === null || !draft.axes.some(({ id }) => id === focusId)) {
      return;
    }

    const field = document.querySelector<HTMLTextAreaElement>(
      `[${EDITOR_ENTITY_ATTRIBUTE}="${focusId}"] textarea`,
    );

    setFocusId(null);
    field?.focus();
    field?.setSelectionRange(field.value.length, field.value.length);
  }, [focusId, draft.axes]);

  return (input: NewAxisInput) => {
    const id = createDraftId();

    apply((each) => addAxis(each, id, input));
    setFocusId(id);
  };
};
