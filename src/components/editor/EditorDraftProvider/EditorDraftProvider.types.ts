import type { ReactNode } from "react";

import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

export interface EditorDraftProviderProps {
  store: QuizDraftStore; // injected: the browser's store now, the API's later
  draft: QuizDraft; // as loaded from the store
  autosaveDelayMs?: number; // after the last change; 1000 by default
  children: ReactNode;
}
