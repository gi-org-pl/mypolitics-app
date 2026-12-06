import type { QuizDraft, QuizDraftTab } from "@/types/quiz-draft";

export interface EditorPreviewProps {
  draft: QuizDraft;
  tab: QuizDraftTab; // the tab "Wypróbuj" was opened from: closing goes back to it
}
