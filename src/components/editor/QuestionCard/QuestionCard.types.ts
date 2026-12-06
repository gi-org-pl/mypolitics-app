import type { ReactNode } from "react";

import type { CategoryOption } from "@/types/editor";

import type { SortableItemControls } from "../EditorSortableList/EditorSortableList.types";

// The sub-tabs of an expanded card, in their order.
export type QuestionCardTab = "answers" | "matching" | "explanation";

// The sub-tabs whose content the list gives the card; the explanation is
// the card's own.
export type QuestionCardPanel = Exclude<QuestionCardTab, "explanation">;

// One question the way its card shows it, in the language the editor edits.
export interface QuestionCardQuestion {
  id: string;
  number: number; // its place in the whole quiz, from 1
  text: string; // "" while it has none
  explanation: string; // shown to the taker under the question; "" for none
  categoryId: string | null; // one of the quiz's categories; null: none
  answerCount: number; // for the delete confirmation
}

export interface QuestionCardProps {
  question: QuestionCardQuestion;
  categories: readonly CategoryOption[]; // the quiz's categories, in their order
  issues?: readonly string[]; // the messages of the question's own items in "Do uzupełnienia"
  isExpanded: boolean; // the list keeps one card expanded at a time
  tab: QuestionCardTab; // the open sub-tab while expanded
  isReadOnly?: boolean; // the quiz is in review or published: it can be read, not changed
  controls?: SortableItemControls; // from the sortable list of Pytania
  renderPanel: (panel: QuestionCardPanel) => ReactNode; // called for the expanded card only
  onExpandedChange: (isExpanded: boolean) => void;
  onTabChange: (tab: QuestionCardTab) => void;
  onTextChange: (text: string) => void;
  onExplanationChange: (explanation: string) => void;
  onCategoryChange: (categoryId: string | null) => void;
  onDuplicate: () => void;
  onDelete: () => void; // after the confirmation
}
