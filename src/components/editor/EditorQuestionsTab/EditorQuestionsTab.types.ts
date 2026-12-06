import type { QuestionCardTab } from "@/components/editor/QuestionCard/QuestionCard.types";

// What the list of Pytania is narrowed to.
export interface QuestionsFilter {
  search: string; // "" for every question
  categoryId: string | null; // the category chip picked; null: "Wszystkie"
}

// A category chip of the list: the category and its number of questions.
export interface QuestionsCategoryChip {
  id: string;
  name: string;
  count: number;
}

// Where an item of "Do uzupełnienia" is in Pytania: the card to open and,
// when the item is about one of them, the sub-tab to show.
export interface QuestionIssuePlace {
  questionId: string;
  tab?: QuestionCardTab;
}
