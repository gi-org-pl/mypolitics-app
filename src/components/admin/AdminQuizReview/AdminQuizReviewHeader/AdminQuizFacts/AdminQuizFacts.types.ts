import type { SurveyReviewStatus } from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";
import type { Survey } from "@/types/survey";

export interface AdminQuizFactsProps {
  survey: Pick<Survey, "id" | "questions" | "createdAt">;
  slugs: string[]; // the main one first
  status: SurveyReviewStatus;
  isPublic: boolean;
  versions: AdminQuizVersion[]; // of its project, newest first
}
