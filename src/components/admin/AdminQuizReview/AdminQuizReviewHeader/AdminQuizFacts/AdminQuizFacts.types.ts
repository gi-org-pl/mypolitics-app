import type { SurveyReviewStatus } from "@/types/admin";
import type { Survey } from "@/types/survey";

export interface AdminQuizFactsProps {
  survey: Pick<Survey, "questions" | "createdAt">;
  slugs: string[]; // the main one first
  status: SurveyReviewStatus;
  isPublic: boolean;
}
