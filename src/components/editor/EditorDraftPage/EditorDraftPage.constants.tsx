import type { ReactNode } from "react";

import { EditorBasicsTab } from "@/components/editor/EditorBasicsTab/EditorBasicsTab";
import { EditorResultsTab } from "@/components/editor/EditorResultsTab/EditorResultsTab";
import { EditorQuestionsTab } from "@/components/editor/EditorQuestionsTab/EditorQuestionsTab";
import type { QuizDraftTab } from "@/types/quiz-draft";

// The content of each tab.
export const EDITOR_TAB_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: <EditorBasicsTab />,
  questions: <EditorQuestionsTab />,
  results: <EditorResultsTab />,
};
