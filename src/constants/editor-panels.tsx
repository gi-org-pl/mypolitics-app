import type { ReactNode } from "react";

import { EditorBasicsTab } from "@/components/editor/EditorBasicsTab/EditorBasicsTab";
import { EditorQuestionsTab } from "@/components/editor/EditorQuestionsTab/EditorQuestionsTab";
import { EditorResultsTab } from "@/components/editor/EditorResultsTab/EditorResultsTab";
import type { QuizDraftTab } from "@/types/quiz-draft";

// The content of each tab of the editor, for a draft that is edited and for a
// quiz that is only read.
export const EDITOR_TAB_PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: <EditorBasicsTab />,
  questions: <EditorQuestionsTab />,
  results: <EditorResultsTab />,
};
