import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface ReviewBannerProps {
  status: QuizDraftStatus;
  note?: string; // what the review asked to change, as the reviewer wrote it
  // The quiz's page in the moderation panel, for an admin session whose
  // send has no owner and so is not on the account's list of quizzes, or
  // that it published.
  moderationPath?: string;
}
