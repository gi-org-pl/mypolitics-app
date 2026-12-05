import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

// Whether a dragged orientation is already in the slot it is over. An answer
// feeds an orientation once at most, and an axis end holds it once, so such a
// drop changes nothing.
export const isAlreadyPlaced = (
  source: EditorDragData | undefined,
  target: EditorDragData | EditorDropData | undefined,
) =>
  source?.kind === "orientation" &&
  target?.kind === "slot" &&
  (target.orientationIds ?? []).includes(source.orientationId);
