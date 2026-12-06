import type { SortableItemControls } from "../EditorSortableList/EditorSortableList.types";

export interface EditorGripProps {
  handleProps: SortableItemControls["handleProps"]; // from the sortable list: listeners, name, ref
}
