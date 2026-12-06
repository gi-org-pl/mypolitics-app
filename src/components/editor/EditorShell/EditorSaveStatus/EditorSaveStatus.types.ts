import type { DraftStoreError } from "@/types/draft-store";
import type { DraftSaveStatus } from "@/types/editor";
import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface EditorSaveStatusProps {
  saveStatus: DraftSaveStatus;
  quizStatus: QuizDraftStatus;
  isReady: boolean; // nothing blocks sending
  error?: DraftStoreError; // why the last save or send failed
  onRetry: () => void;
  onExport: () => void;
}
