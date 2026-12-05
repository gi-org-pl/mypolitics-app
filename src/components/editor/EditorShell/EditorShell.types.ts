import type { ReactNode } from "react";

import type { QuizDraftTab } from "@/types/quiz-draft";

export interface EditorShellProps {
  panels: Record<QuizDraftTab, ReactNode>; // the content of each tab
}
