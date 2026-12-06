import type { CategoryOption } from "@/types/editor";

export interface GhostQuestionCategoryProps {
  categories: readonly CategoryOption[];
  categoryId: string | null; // one of `categories`, or null: no category
  onPick: (categoryId: string | null) => void;
}
