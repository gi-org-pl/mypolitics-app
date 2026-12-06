import type { AdminQuizFilter, AdminSurveysOutcome } from "@/types/admin";

export interface AdminQuizListProps {
  outcome?: AdminSurveysOutcome; // undefined while the list is read
  filter: AdminQuizFilter;
  search: string;
  onFilterChange: (filter: AdminQuizFilter) => void;
  onSearchChange: (search: string) => void;
  onRetry: () => void; // read the list again
}
