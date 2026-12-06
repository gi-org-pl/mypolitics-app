import type { QuizCategory } from "@/types/home";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export type QuizTab = "all" | QuizCategory;

export interface QuizSectionProps {
  quizzes: QuizCatalogueEntry[];
  onShowMore: () => void;
  onCreate: () => void;
}
