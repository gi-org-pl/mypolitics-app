import type { SortableItemControls } from "@/components/editor/EditorSortableList/EditorSortableList.types";

import type { CanvasEntry } from "../ResultModuleCanvas.types";

export interface CanvasModuleProps {
  item: CanvasEntry;
  isSelected: boolean;
  controls: SortableItemControls;
  onSelect: () => void;
  onTitleChange: (title: string) => void;
}
