import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import type { SortableItemProps } from "./SortableItem.types";

// One item of a sortable list: where it is while the list makes room, and
// the listeners for its grip.
export const SortableItem = ({
  id,
  listId,
  label,
  children,
}: SortableItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    data: { kind: "item", listId, label },
  });

  return children({
    setNodeRef,
    isDragging,
    style: { transform: CSS.Translate.toString(transform), transition },
    handleProps: { ...attributes, ...listeners, ref: setActivatorNodeRef },
  });
};
