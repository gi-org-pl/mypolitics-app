import type { ReactNode } from "react";

import { EditorBasicsTab } from "@/components/editor/EditorBasicsTab/EditorBasicsTab";
import type { QuizDraftTab } from "@/types/quiz-draft";

// The content of each tab. The tabs still to come (EditorQuestionsTab,
// EditorResultsTab) take their place here; until then a tab is its empty
// sheet.
export const EDITOR_TAB_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: <EditorBasicsTab />,
  questions: null,
  results: null,
};
