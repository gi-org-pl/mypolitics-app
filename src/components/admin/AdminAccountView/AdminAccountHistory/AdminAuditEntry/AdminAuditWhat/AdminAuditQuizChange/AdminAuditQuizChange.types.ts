import type { AccountAuditAction } from "@/types/admin";

export interface AdminAuditQuizChangeProps {
  action: Extract<
    AccountAuditAction,
    "OWNER_ASSIGNED" | "SURVEY_APPROVED" | "SURVEY_RETURNED_TO_DRAFT"
  >;
  surveyId?: string;
  title?: string; // none: the quiz could not be named
}
