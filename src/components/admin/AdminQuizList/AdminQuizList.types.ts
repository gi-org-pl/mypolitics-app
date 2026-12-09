import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";

export interface AdminQuizListProps {
  outcome?: ReviewQueueOutcome; // undefined while the first page is read
  isUpdating?: boolean; // the next page is read; the last one stays
  filter: AdminQuizFilter;
  search: string; // within the page shown
  waitingCount?: number; // how many wait for a review; undefined: not known
  onFilterChange: (filter: AdminQuizFilter) => void;
  onSearchChange: (search: string) => void;
  onPageChange: (page: number) => void;
  onRetry: () => void; // read the page again
}
