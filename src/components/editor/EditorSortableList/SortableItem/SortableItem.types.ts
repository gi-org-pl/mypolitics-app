import type { ReactNode } from "react";

import type { SortableItemControls } from "../EditorSortableList.types";

export interface SortableItemProps {
  id: string;
  listId: string;
  label: string;
  children: (
    controls: Omit<SortableItemControls, "moveUp" | "moveDown">,
  ) => ReactNode;
}
