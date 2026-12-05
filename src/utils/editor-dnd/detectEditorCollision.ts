import {
  type CollisionDetection,
  pointerWithin,
  rectIntersection,
} from "@dnd-kit/core";

// Where a dragged item is over: the target under the pointer when there is
// one; otherwise - the keyboard has no pointer - the target it overlaps most.
export const detectEditorCollision: CollisionDetection = (args) => {
  const within = pointerWithin(args);

  return within.length > 0 ? within : rectIntersection(args);
};
