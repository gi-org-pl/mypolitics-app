import type { ReactNode } from "react";

import type { QuizDraftTab } from "@/types/quiz-draft";

// The content of each tab. The tabs of M3 (EditorBasicsTab,
// EditorQuestionsTab, EditorResultsTab) take their place here as they come;
// until then a tab is its empty sheet.
export const EDITOR_TAB_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: null,
  questions: null,
  results: null,
};
