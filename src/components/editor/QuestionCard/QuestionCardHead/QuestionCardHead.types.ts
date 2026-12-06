import type { CategoryOption } from "@/types/editor";

import type { SortableItemControls } from "../../EditorSortableList/EditorSortableList.types";

export interface QuestionCardHeadProps {
  number: number;
  categoryId: string | null;
  categories: readonly CategoryOption[];
  isExpanded: boolean;
  bodyId: string; // the id of the card's sub-tabs, which "Pytanie n" opens
  isReadOnly: boolean;
  handleProps?: SortableItemControls["handleProps"]; // none: the card cannot be moved
  onToggle: () => void;
  onCategoryChange: (categoryId: string | null) => void;
  onDuplicate: () => void;
  onDelete: () => void; // asks for the confirmation
}
