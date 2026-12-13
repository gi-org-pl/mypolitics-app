import type { NewVersionResult, VersionTarget } from "@/types/draft-store";
import type { QuizDraftStatus } from "@/types/quiz-draft";

export type ReviewModal = "send" | "withdraw" | "version";

export interface SubmitForReviewProps {
  status: QuizDraftStatus;
  blockingCount: number; // the things that stop sending
  onRequestReview: () => Promise<boolean>; // flushes the save, then sends
  onWithdraw: () => Promise<boolean>;
  // The published quiz the draft can replace, and replacing it with the
  // reason; without both there is only the send.
  versionTarget?: VersionTarget;
  onPublishVersion?: (reason: string) => Promise<NewVersionResult>;
  onVersionTargetStale?: () => void; // a try failed: the quiz may have changed
}
