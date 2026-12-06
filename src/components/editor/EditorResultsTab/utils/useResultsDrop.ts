import type { EditorDropAction } from "@/types/editor-dnd";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { moveListItem } from "@/utils/quiz-draft/operations/moveListItem";

import { MODULES_LIST_PREFIX } from "../EditorResultsTab.constants";

// What a finished drag does in Wyniki: a module dropped on another of its
// column takes its place. Nothing else is dragged on this tab.
export const useResultsDrop = () => {
  const { apply } = useEditorDraft();

  return (action: EditorDropAction) => {
    if (
      action.type !== "reorder" ||
      !action.listId.startsWith(MODULES_LIST_PREFIX)
    ) {
      return;
    }

    apply((each) =>
      moveListItem(
        each,
        "resultModules",
        action.activeId,
        each.resultModules.findIndex(({ id }) => id === action.overId),
      ),
    );
  };
};
