import {
  type CollisionDetection,
  pointerWithin,
  rectIntersection,
} from "@dnd-kit/core";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

import { detectAlignedItem } from "./detectAlignedItem";
import { isDropTargetFor } from "./isDropTargetFor";

// Where a dragged item is over, of the targets it can be dropped on: the one
// under the pointer when there is one; otherwise - the keyboard has no
// pointer - the place a list item is lined up with, or the slot an
// orientation overlaps most.
export const detectEditorCollision: CollisionDetection = (args) => {
  const dragged = args.active.data.current as EditorDragData | undefined;
  const usable = {
    ...args,
    droppableContainers: args.droppableContainers.filter(({ data }) =>
      isDropTargetFor(
        dragged,
        data.current as EditorDragData | EditorDropData | undefined,
      ),
    ),
  };

  if (dragged?.kind === "item" && !args.pointerCoordinates) {
    return detectAlignedItem(usable);
  }

  const within = pointerWithin(usable);

  return within.length > 0 ? within : rectIntersection(usable);
};
