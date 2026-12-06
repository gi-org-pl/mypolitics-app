import type { AdminQuizFilter, AdminSurveysOutcome } from "@/types/admin";

export interface AdminQuizListBodyProps {
  outcome?: AdminSurveysOutcome; // undefined while the list is read
  filter: AdminQuizFilter;
  search: string;
  onRetry: () => void;
}
