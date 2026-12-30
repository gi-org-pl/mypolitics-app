import type {
  AdminQuizFilters,
  AdminQuizListing,
} from "@/types/admin-quizzes";

export interface AdminQuizListResultsProps {
  listing: AdminQuizListing;
  hasCards: boolean; // whether the questions and the solves are known
  senders?: ReadonlyMap<string, string>; // names by account id; undefined when they may not be known
  filters: AdminQuizFilters;
  onChange: (change: Partial<AdminQuizFilters>) => void;
}
