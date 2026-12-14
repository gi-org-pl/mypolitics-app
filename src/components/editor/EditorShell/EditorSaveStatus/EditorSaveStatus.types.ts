import type { AccountSyncState, DraftStoreError } from "@/types/draft-store";
import type { DraftSaveStatus } from "@/types/editor";
import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface EditorSaveStatusProps {
  saveStatus: DraftSaveStatus;
  quizStatus: QuizDraftStatus;
  isReady: boolean; // nothing blocks sending
  error?: DraftStoreError; // why the last save or send failed
  accountStatus?: AccountSyncState; // where the account's copy stands; "off" when not given
  onRetry: () => void;
  onRetryAccount?: () => void; // saves to the account again after a refusal
  onExport: () => void;
}
