import type { SurveyReviewStatus } from "@/types/admin";

export const STATUS_BADGE_TYPES: Record<
  SurveyReviewStatus,
  "default" | "warning" | "success"
> = {
  DRAFT: "default",
  IN_REVIEW: "warning",
  APPROVED: "success",
};
