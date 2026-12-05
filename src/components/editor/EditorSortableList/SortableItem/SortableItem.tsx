import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useLingui } from "@lingui/react/macro";

import { toSortableId } from "@/utils/editor-dnd/toSortableId";
import { prefersReducedMotion } from "@/utils/motion/prefersReducedMotion";

import { SORTABLE_TRANSITION } from "./SortableItem.constants";
import type { SortableItemProps } from "./SortableItem.types";
import { animateEveryMove } from "./utils/animateEveryMove";

// One item of a sortable list: where it is while the list makes room, and
// the listeners for its grip, which is named for a screen reader. It slides
// to a new place in 300 ms - after a drag and after a move with the buttons -
// and jumps there under reduced motion.
export const SortableItem = ({
  id,
  listId,
  label,
  children,
}: SortableItemProps) => {
  const { t } = useLingui();
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: toSortableId(listId, id),
    data: { kind: "item", listId, itemId: id, label },
    transition: prefersReducedMotion() ? null : SORTABLE_TRANSITION,
    animateLayoutChanges: animateEveryMove,
  });

  return children({
    setNodeRef,
    isDragging,
    style: { transform: CSS.Translate.toString(transform), transition },
    handleProps: {
      ...attributes,
      ...listeners,
      "aria-label": t`Przeciągnij: ${label}`,
      ref: setActivatorNodeRef,
    },
  });
};
