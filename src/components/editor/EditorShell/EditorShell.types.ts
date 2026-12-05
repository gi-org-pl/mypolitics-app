import type { ReactNode } from "react";

import type { QuizDraftTab } from "@/types/quiz-draft";

export interface EditorShellProps {
  panels: Record<QuizDraftTab, ReactNode>; // the content of each tab
  onSend: () => void; // "Wyślij do sprawdzenia", once nothing blocks it
}
