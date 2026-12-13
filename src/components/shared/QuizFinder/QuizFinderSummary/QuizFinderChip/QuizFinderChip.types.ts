import type { QuizOptionIcon } from "@/types/quiz-filters";

export interface QuizFinderChipProps {
  name: string; // the short name of the question, translated
  answer: string; // the answer chosen, translated
  icon: QuizOptionIcon; // of the answer
  onEdit: () => void;
}
