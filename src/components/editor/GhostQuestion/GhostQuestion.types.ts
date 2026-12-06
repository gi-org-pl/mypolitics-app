import type { CategoryOption } from "@/types/editor";

export interface NewQuestion {
  text: string; // the first thing typed
  categoryId: string | null; // null: no category
}

export interface GhostQuestionProps {
  number: number; // of the question it creates: one more than the quiz has
  categories: readonly CategoryOption[]; // the quiz's categories, in their order
  filterCategoryId: string | null; // the category the list is filtered by; null: all
  onCreate: (question: NewQuestion) => void; // with the first thing typed into it
}
