import type {
  EditorDragData,
  EditorDropAction,
  EditorDropData,
} from "@/types/editor-dnd";

import { isAlreadyPlaced } from "./isAlreadyPlaced";

interface DragEnd {
  active: { id: string | number; data: { current?: unknown } };
  over: { id: string | number; data: { current?: unknown } } | null;
}

// What a finished drag asks for: an orientation dropped on a slot is placed
// there; an item dropped on another item of its own list moves there.
// Anything else - no target, an orientation onto a slot that holds it
// already, the item onto itself, an orientation onto a list, an item onto
// another list - asks for nothing.
export const toDropAction = ({
  active,
  over,
}: DragEnd): EditorDropAction | null => {
  const source = active.data.current as EditorDragData | undefined;
  const target = over?.data.current as
    | EditorDragData
    | EditorDropData
    | undefined;

  if (!source || !over || !target) return null;

  if (
    source.kind === "orientation" &&
    target.kind === "slot" &&
    !isAlreadyPlaced(source, target)
  ) {
    return {
      type: "place",
      orientationId: source.orientationId,
      targetId: target.targetId,
    };
  }

  if (
    source.kind === "item" &&
    target.kind === "item" &&
    source.listId === target.listId &&
    source.itemId !== target.itemId
  ) {
    return {
      type: "reorder",
      listId: source.listId,
      activeId: source.itemId,
      overId: target.itemId,
    };
  }

  return null;
};
