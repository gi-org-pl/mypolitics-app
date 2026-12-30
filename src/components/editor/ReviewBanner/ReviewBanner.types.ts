import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface ReviewBannerProps {
  status: QuizDraftStatus;
  note?: string; // what the review asked to change, as the reviewer wrote it
  // The quiz's page in the moderation panel, for an admin session that sent
  // or published it.
  moderationPath?: string;
}
