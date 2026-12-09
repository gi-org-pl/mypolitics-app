import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilter, SurveyReviewStatus } from "@/types/admin";

// The statuses a filter of the quiz list lets through.
export const toAdminQuizStatuses = (
  filter: AdminQuizFilter,
): SurveyReviewStatus[] =>
  ADMIN_QUIZ_FILTERS.find((entry) => entry.id === filter)?.statuses ?? [];
