import type { HomeQuiz, QuizCategory } from "@/types/home";

export type QuizTab = "all" | QuizCategory;

export interface QuizSectionProps {
  quizzes: HomeQuiz[];
  onShowMore: () => void;
  onCreate: () => void;
}
