import type {
  AdminQuizFilters,
  AdminQuizListing,
} from "@/types/admin-quizzes";
import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";

export interface AdminQuizListProps {
  status: QuizCatalogueStatus;
  listing?: AdminQuizListing; // undefined until the quizzes are read
  hasCards: boolean; // whether the questions and the solves are known
  senders?: ReadonlyMap<string, string>; // names by account id; undefined when they may not be known
  filters: AdminQuizFilters;
  onChange: (change: Partial<AdminQuizFilters>) => void;
  onRetry: () => void;
}
