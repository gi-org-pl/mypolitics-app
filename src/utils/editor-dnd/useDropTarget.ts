import { useDroppable } from "@dnd-kit/core";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

import { isAlreadyPlaced } from "./isAlreadyPlaced";

// Makes a slot a place to drop an orientation on. `isOver` is true while an
// orientation the slot does not hold yet is above it, for the slot's drop
// state; one it holds would change nothing there, so it is not marked.
// `refusedIds` are orientations the slot may not take although it does not
// hold them - the one at the other end of an axis: they are not placed
// either, and `isRefused` is true while one of them is above the slot, so it
// can show that the pill cannot go there.
export const useDropTarget = (
  targetId: string,
  label: string,
  orientationIds: readonly string[] = [],
  refusedIds: readonly string[] = [],
) => {
  const data: EditorDropData = {
    kind: "slot",
    targetId,
    label,
    orientationIds:
      refusedIds.length > 0
        ? [...orientationIds, ...refusedIds]
        : orientationIds,
  };
  const { setNodeRef, isOver, active } = useDroppable({
    id: `slot:${targetId}`,
    data,
  });
  const dragged = active?.data.current as EditorDragData | undefined;
  const isOrientationOver = isOver && dragged?.kind === "orientation";

  return {
    setNodeRef,
    isOver: isOrientationOver && !isAlreadyPlaced(dragged, data),
    isRefused:
      isOrientationOver &&
      dragged.kind === "orientation" &&
      refusedIds.includes(dragged.orientationId),
  };
};
