import type { SortableItemControls } from "@/components/editor/EditorSortableList/EditorSortableList.types";

export interface ModuleHandleProps {
  name: string; // of the module, for the grip's name
  handleProps: SortableItemControls["handleProps"];
}
