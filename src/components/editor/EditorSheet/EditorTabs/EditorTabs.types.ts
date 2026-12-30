import type { QuizDraftTab } from "@/types/quiz-draft";

export interface EditorTabsProps {
  tab: QuizDraftTab;
  counts: Record<QuizDraftTab, number>; // things left on each tab
  onChange: (tab: QuizDraftTab) => void;
}
