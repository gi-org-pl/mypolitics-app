import { useLayoutEffect, useState } from "react";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";

// Puts the focus at the end of the text field of an entity just created, as
// soon as it is among `ids` and so on the page - so what was begun in an
// outline row goes on being typed in the new row. The returned function
// names the entity to wait for.
export const useNewEntityFocus = (ids: readonly string[]) => {
  const [focusId, setFocusId] = useState<string | null>(null);

  useLayoutEffect(() => {
    if (focusId === null || !ids.includes(focusId)) return;

    const field = document.querySelector<HTMLTextAreaElement>(
      `[${EDITOR_ENTITY_ATTRIBUTE}="${focusId}"] textarea`,
    );

    setFocusId(null);
    field?.focus();
    field?.setSelectionRange(field.value.length, field.value.length);
  }, [focusId, ids]);

  return setFocusId;
};
