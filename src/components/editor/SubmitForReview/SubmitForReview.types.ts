import type { QuizDraftStatus } from "@/types/quiz-draft";

export type ReviewModal = "send" | "withdraw";

export interface SubmitForReviewProps {
  status: QuizDraftStatus;
  blockingCount: number; // the things that stop sending
  onRequestReview: () => Promise<boolean>; // flushes the save, then sends
  onWithdraw: () => Promise<boolean>;
}
