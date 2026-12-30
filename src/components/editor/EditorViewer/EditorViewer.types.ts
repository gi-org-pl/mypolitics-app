import type { QuizDraft } from "@/types/quiz-draft";

export interface EditorViewerProps {
  draft: QuizDraft; // the quiz as read; it is stored nowhere
  backLink: { to: string; label: string };
  onEdit?: () => void; // opens the quiz for editing; no button without it
  isOpening?: boolean;
  isOpenFailed?: boolean; // the quiz could not be opened for editing
}
