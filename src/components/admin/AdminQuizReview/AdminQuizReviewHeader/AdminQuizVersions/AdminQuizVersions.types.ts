import type { AdminQuizVersion } from "@/types/admin-versions";

export interface AdminQuizVersionsProps {
  surveyId: string; // the version under review
  versions: AdminQuizVersion[]; // of its project, newest first
}
