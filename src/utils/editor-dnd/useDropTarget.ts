import { useDroppable } from "@dnd-kit/core";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

import { isAlreadyPlaced } from "./isAlreadyPlaced";

// Makes a slot a place to drop an orientation on. `isOver` is true while an
// orientation the slot does not hold yet is above it, for the slot's drop
// state; one it holds would change nothing there, so it is not marked.
export const useDropTarget = (
  targetId: string,
  label: string,
  orientationIds: readonly string[] = [],
) => {
  const data: EditorDropData = {
    kind: "slot",
    targetId,
    label,
    orientationIds,
  };
  const { setNodeRef, isOver, active } = useDroppable({
    id: `slot:${targetId}`,
    data,
  });
  const dragged = active?.data.current as EditorDragData | undefined;

  return {
    setNodeRef,
    isOver:
      isOver &&
      dragged?.kind === "orientation" &&
      !isAlreadyPlaced(dragged, data),
  };
};
