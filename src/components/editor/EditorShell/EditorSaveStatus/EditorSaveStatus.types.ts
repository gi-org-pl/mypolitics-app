import type { DraftSaveStatus } from "@/types/editor";
import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface EditorSaveStatusProps {
  saveStatus: DraftSaveStatus;
  quizStatus: QuizDraftStatus;
  isReady: boolean; // nothing blocks sending
  onRetry: () => void;
  onExport: () => void;
}
