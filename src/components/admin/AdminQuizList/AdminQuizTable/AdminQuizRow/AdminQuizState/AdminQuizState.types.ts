import type { AdminQuizEntry } from "@/types/admin-quizzes";

export interface AdminQuizStateProps {
  quiz: Pick<AdminQuizEntry, "status" | "isPublic">;
  isStatusShown: boolean; // not in a tab of one status
  hasNewVersion: boolean; // one waits for a review while another is live
}
