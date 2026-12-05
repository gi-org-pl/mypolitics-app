import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useLingui } from "@lingui/react/macro";

import { toSortableId } from "@/utils/editor-dnd/toSortableId";

import type { SortableItemProps } from "./SortableItem.types";

// One item of a sortable list: where it is while the list makes room, and
// the listeners for its grip, which is named for a screen reader.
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
