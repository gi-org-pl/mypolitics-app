export interface CategoriesPanelItem {
  id: string;
  name: string; // in the language the editor edits
  questionCount: number;
  axisCount: number; // axes in the category; they lose it with the category
  isHidden: boolean; // not offered to the taker, still counts in the result
  importance: number; // a preset, or any positive number from an import
}

export interface CategoriesPanelProps {
  categories: readonly CategoriesPanelItem[]; // in their order
  onRename: (categoryId: string, name: string) => void;
  onHiddenChange: (categoryId: string, isHidden: boolean) => void;
  onImportanceChange: (categoryId: string, importance: number) => void;
  onDelete: (categoryId: string) => void; // confirmed; its questions and axes are left without a category
  onAdd: () => void; // a new category at the end, with an empty name to type
  onClose: () => void;
}
