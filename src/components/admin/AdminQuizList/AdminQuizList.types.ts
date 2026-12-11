import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";
import type { QuizTag } from "@/types/quiz-tags";

export interface AdminQuizListProps {
  outcome?: ReviewQueueOutcome; // undefined while the first page is read
  isUpdating?: boolean; // the next page is read; the last one stays
  filter: AdminQuizFilter;
  tag?: QuizTag; // the topic the quizzes have; none: any
  search: string; // in the title; the outcome is already narrowed by it
  waitingCount?: number; // how many wait for a review; undefined: not known
  onFilterChange: (filter: AdminQuizFilter) => void;
  onTagChange: (tag?: QuizTag) => void;
  onSearchChange: (search: string) => void;
  onPageChange: (page: number) => void;
  onRetry: () => void; // read the page again
}
