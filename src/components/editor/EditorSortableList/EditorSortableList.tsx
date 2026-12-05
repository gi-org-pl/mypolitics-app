import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { moveItem } from "@/utils/array/moveItem";
import { toSortableId } from "@/utils/editor-dnd/toSortableId";

import type { EditorSortableListProps } from "./EditorSortableList.types";
import { SortableItem } from "./SortableItem/SortableItem";

// A list of the editor put in order by dragging its items' grips - or by
// the keyboard on a grip, or with "up" and "down" where the item offers them.
// Inside EditorDragAndDrop, which reports a finished move as `reorder`; the
// caller hands that to `onReorder` with `arrayMove`, as the moves here do.
export const EditorSortableList = ({
  listId,
  ids,
  getLabel,
  onReorder,
  renderItem,
}: EditorSortableListProps) => (
  <SortableContext
    id={listId}
    items={ids.map((id) => toSortableId(listId, id))}
    strategy={verticalListSortingStrategy}
  >
    {ids.map((id, index) => (
      <SortableItem key={id} id={id} listId={listId} label={getLabel(id)}>
        {(controls) =>
          renderItem(id, {
            ...controls,
            moveUp:
              index > 0 ? () => onReorder(moveItem(ids, id, -1)) : undefined,
            moveDown:
              index < ids.length - 1
                ? () => onReorder(moveItem(ids, id, 1))
                : undefined,
          })
        }
      </SortableItem>
    ))}
  </SortableContext>
);
