import type { AdminQuizEntry } from "@/types/admin-quizzes";

export interface AdminQuizVersionProps {
  version: AdminQuizEntry;
  number: number; // from the oldest version, which is 1
  isLive: boolean; // people take this one
  otherTitle?: string; // when it is not the title of the row
}
