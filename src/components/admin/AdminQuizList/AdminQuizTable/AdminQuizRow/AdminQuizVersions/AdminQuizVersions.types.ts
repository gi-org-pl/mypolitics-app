import type { AdminQuizEntry } from "@/types/admin-quizzes";

export interface AdminQuizVersionsProps {
  id: string; // for the button that opens them
  versions: AdminQuizEntry[]; // newest first
  liveId?: string; // the version people take
  title: string; // of the quiz in the row
}
