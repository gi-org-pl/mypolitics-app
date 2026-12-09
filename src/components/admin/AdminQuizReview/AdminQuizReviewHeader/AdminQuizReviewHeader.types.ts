import type { AdminQuizDialog, SurveyReviewStatus } from "@/types/admin";

export interface AdminQuizReviewHeaderProps {
  title?: string; // a quiz without a title gets a placeholder
  status: SurveyReviewStatus;
  isPublic?: boolean; // undefined when the API does not say
  canAssignOwner?: boolean; // an admin may assign the author; off by default
  onOpen: (dialog: AdminQuizDialog) => void;
}
