import type { KeyboardCoordinateGetter } from "@dnd-kit/core";
import { hasSortableData } from "@dnd-kit/sortable";

const STEP: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

// Where an arrow up or down moves a list item with the keyboard: to the next
// place of its list, lined up with it by the bottom edge below the item's own
// place and by the top edge above it. Nowhere past the ends of the list.
export const getNextPlaceCoordinates: KeyboardCoordinateGetter = (
  event,
  { context: { active, collisionRect, droppableRects, over } },
) => {
  const step = STEP[event.code];

  if (!step || !collisionRect || !active || !hasSortableData(active)) return;

  const { items, index: ownIndex } = active.data.current.sortable;
  const overIndex = over ? items.indexOf(over.id) : -1;
  const nextIndex = (overIndex < 0 ? ownIndex : overIndex) + step;
  const next = droppableRects.get(items[nextIndex]);

  if (!next) return;

  return {
    x: next.left,
    y: nextIndex > ownIndex ? next.bottom - collisionRect.height : next.top,
  };
};
