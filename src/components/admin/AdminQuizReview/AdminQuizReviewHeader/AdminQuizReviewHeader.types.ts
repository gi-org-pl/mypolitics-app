import type { AdminQuizDialog, SurveyReviewStatus } from "@/types/admin";

export interface AdminQuizReviewHeaderProps {
  title?: string; // a quiz without a title gets a placeholder
  status: SurveyReviewStatus;
  hasNote: boolean;
  isPublic?: boolean; // undefined when the API does not say
  onOpen: (dialog: AdminQuizDialog) => void;
}
