import type { QuizDraftStatus } from "@/types/quiz-draft";

export interface ReviewBannerProps {
  status: QuizDraftStatus;
  note?: string; // what the review asked to change, as the reviewer wrote it
}
