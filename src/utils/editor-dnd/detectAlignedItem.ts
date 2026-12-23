import type { ClientRect, CollisionDetection } from "@dnd-kit/core";

// Where an item moved with the keyboard is over: the place it is lined up
// with, by its bottom edge below its own place and by its top edge above it.
// Items differ in height, so the overlap would hold a tall one to its own
// place.
export const detectAlignedItem: CollisionDetection = ({
  active,
  collisionRect,
  droppableContainers,
  droppableRects,
}) => {
  const own = droppableRects.get(active.id);
  const edge = own && collisionRect.top > own.top ? "bottom" : "top";
  const distance = (rect: ClientRect) =>
    Math.abs(rect[edge] - collisionRect[edge]);

  return droppableContainers
    .flatMap(({ id }) => {
      const rect = droppableRects.get(id);

      return rect ? [{ id, distance: distance(rect) }] : [];
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 1)
    .map(({ id }) => ({ id }));
};
