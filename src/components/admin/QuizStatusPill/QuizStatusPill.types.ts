import type { SurveyReviewStatus } from "@/types/admin";

export interface QuizStatusPillProps {
  status: SurveyReviewStatus;
  isPublic?: boolean; // a published quiz: listed, or reachable only by its link
}
