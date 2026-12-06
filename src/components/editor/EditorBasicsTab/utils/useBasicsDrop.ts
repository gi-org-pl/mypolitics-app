import { OUTLINE_AXIS_ID } from "@/constants/editor";
import type { EditorDropAction } from "@/types/editor-dnd";
import type { NewAxisInput } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { readAxisEndTargetId } from "@/utils/editor-dnd/readAxisEndTargetId";
import { addToAxisSide } from "@/utils/quiz-draft/operations/addToAxisSide";
import { moveListItem } from "@/utils/quiz-draft/operations/moveListItem";

import { AXES_LIST_ID } from "../EditorBasicsTab.constants";

// What a finished drag does in Podstawy: a pill dropped on an axis end goes
// there (a regular end swaps its orientation), one dropped on an end of the
// outline axis starts a new axis with it, and an axis dropped on another
// takes its place.
export const useBasicsDrop = (createAxis: (input: NewAxisInput) => void) => {
  const { apply } = useEditorDraft();

  return (action: EditorDropAction) => {
    if (action.type === "reorder") {
      if (action.listId !== AXES_LIST_ID) return;

      apply((each) =>
        moveListItem(
          each,
          "axes",
          action.activeId,
          each.axes.findIndex(({ id }) => id === action.overId),
        ),
      );
      return;
    }

    const end = readAxisEndTargetId(action.targetId);

    if (!end) return;
    if (end.axisId === OUTLINE_AXIS_ID) {
      createAxis({ side: end.side, orientationId: action.orientationId });
      return;
    }

    apply((each) =>
      addToAxisSide(each, end.axisId, end.side, action.orientationId),
    );
  };
};
