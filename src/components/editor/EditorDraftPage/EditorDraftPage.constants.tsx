import type { ReactNode } from "react";

import { EditorBasicsTab } from "@/components/editor/EditorBasicsTab/EditorBasicsTab";
import { EditorQuestionsTab } from "@/components/editor/EditorQuestionsTab/EditorQuestionsTab";
import type { QuizDraftTab } from "@/types/quiz-draft";

// The content of each tab. The tab still to come (EditorResultsTab) takes
// its place here; until then it is its empty sheet.
export const EDITOR_TAB_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: <EditorBasicsTab />,
  questions: <EditorQuestionsTab />,
  results: null,
};
