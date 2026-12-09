import type { AccountAuditQuizAction } from "@/types/admin";

export interface AdminAuditQuizChangeProps {
  action: AccountAuditQuizAction;
  surveyId?: string;
  title?: string; // none: the quiz could not be named
}
