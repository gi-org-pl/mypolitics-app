import type { CategoryOption } from "@/types/editor";
import type { useMenuPopover } from "@/utils/menu/useMenuPopover";

export interface QuestionCategoryProps {
  number: number; // of the question, for the pill's name
  categoryId: string | null; // one of `categories`, or null: no category
  categories: readonly CategoryOption[];
  menu: ReturnType<typeof useMenuPopover>; // the card's, so its ⋯ menu can open it too
  isDisabled: boolean;
  onPick: (categoryId: string | null) => void;
}
