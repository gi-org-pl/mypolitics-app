import {
  type AnimateLayoutChanges,
  defaultAnimateLayoutChanges,
} from "@dnd-kit/sortable";

// Whether an item slides to its new place. dnd-kit slides it only after a
// drag; an item moved with the up and down buttons slides the same way, as
// if it had been dragged. Without a transition - under reduced motion -
// nothing slides.
export const animateEveryMove: AnimateLayoutChanges = (args) =>
  defaultAnimateLayoutChanges({ ...args, wasDragging: true });
