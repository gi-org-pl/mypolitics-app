import type { QuizExample } from "../QuizExampleResults.types";

export interface QuizExampleChipsProps {
  examples: QuizExample[];
  activeIndex: number;
  onSelect: (index: number) => void;
}
