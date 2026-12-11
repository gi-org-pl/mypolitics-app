import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";

export interface AdminQuizListBodyProps {
  outcome?: ReviewQueueOutcome; // undefined while the first page is read
  isUpdating: boolean; // the next page is read; the last one stays
  filter: AdminQuizFilter;
  search: string;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
