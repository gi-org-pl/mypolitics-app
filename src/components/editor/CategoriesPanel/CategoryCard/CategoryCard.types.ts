import type { CategoriesPanelItem } from "../CategoriesPanel.types";

export interface CategoryCardProps {
  category: CategoriesPanelItem;
  onRename: (name: string) => void;
  onHiddenChange: (isHidden: boolean) => void;
  onImportanceChange: (importance: number) => void;
  onDelete: () => void; // asks for the confirmation
}
