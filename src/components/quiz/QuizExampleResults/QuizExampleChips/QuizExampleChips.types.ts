import type { QuizExample } from "@/types/quiz-example";

export interface QuizExampleChipsProps {
  examples: QuizExample[];
  activeIndex: number;
  onSelect: (index: number) => void;
}
