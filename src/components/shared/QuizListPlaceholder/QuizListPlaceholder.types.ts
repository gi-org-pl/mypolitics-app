import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";

export interface QuizListPlaceholderProps {
  status: Exclude<QuizCatalogueStatus, "ready">;
  count: number; // how many cards the list usually has
  onRetry: () => void;
}
