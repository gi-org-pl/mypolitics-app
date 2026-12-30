import type { SurveyReviewStatus } from "@/types/admin";

export interface AdminQuizStateLabelProps {
  status: SurveyReviewStatus;
  isPublic: boolean; // whether the public list shows it once published
  phoneLabel?: string; // a shorter name for a phone, translated; an empty one leaves the icon alone
}
