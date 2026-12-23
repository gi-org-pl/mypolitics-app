import {
  type ClientRect,
  defaultKeyboardCoordinateGetter,
  type KeyboardCoordinateGetter,
} from "@dnd-kit/core";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";

import { getNextPlaceCoordinates } from "./getNextPlaceCoordinates";
import { isDropTargetFor } from "./isDropTargetFor";

const AHEAD: Partial<
  Record<string, (target: ClientRect, from: ClientRect) => boolean>
> = {
  ArrowRight: (target, from) => target.left >= from.right,
  ArrowLeft: (target, from) => target.right <= from.left,
  ArrowDown: (target, from) => target.top >= from.bottom,
  ArrowUp: (target, from) => target.bottom <= from.top,
};

const distance = (a: ClientRect, b: ClientRect) =>
  Math.hypot(
    a.left + a.width / 2 - (b.left + b.width / 2),
    a.top + a.height / 2 - (b.top + b.height / 2),
  );

// Where an arrow moves a dragged item with the keyboard: a list item to the
// next place in its list and nowhere past its ends; a pill of the pool onto
// the nearest slot that way, so a few presses reach any answer; and, with no
// slot that way, by the usual small step.
export const getEditorKeyboardCoordinates: KeyboardCoordinateGetter = (
  event,
  args,
) => {
  const isAhead = AHEAD[event.code];

  // dnd-kit cancels the key only when it moves the item, not when it scrolls
  // the page to it instead: the browser would scroll as well.
  if (isAhead) event.preventDefault();

  const { active, collisionRect, droppableRects, droppableContainers, over } =
    args.context;
  const dragged = active?.data.current as EditorDragData | undefined;

  if (dragged?.kind === "item") return getNextPlaceCoordinates(event, args);

  if (collisionRect && isAhead) {
    const nearest = droppableContainers
      .getEnabled()
      .flatMap(({ id, data }) => {
        const rect = droppableRects.get(id);

        return rect &&
          isDropTargetFor(
            dragged,
            data.current as EditorDragData | EditorDropData | undefined,
          ) &&
          id !== over?.id &&
          isAhead(rect, collisionRect)
          ? [rect]
          : [];
      })
      .sort(
        (a, b) => distance(a, collisionRect) - distance(b, collisionRect),
      )[0];

    if (nearest) return { x: nearest.left, y: nearest.top };
  }

  return defaultKeyboardCoordinateGetter(event, args);
};
