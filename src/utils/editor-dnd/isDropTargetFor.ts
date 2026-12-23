import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

// Whether a drop there can do anything: an item goes to a place in its own
// list, an orientation onto a slot. The two lie one inside another - answers
// in an open question, slots in an axis - so the rest must not be in the way.
export const isDropTargetFor = (
  dragged: EditorDragData | undefined,
  target: EditorDragData | EditorDropData | undefined,
): boolean =>
  dragged?.kind === "item"
    ? target?.kind === "item" && target.listId === dragged.listId
    : target?.kind === "slot";
