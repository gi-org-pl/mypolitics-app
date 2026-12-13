import type { QuizFinderQuestion } from "@/types/quiz-finder";

export interface QuizFinderSummaryProps {
  questions: readonly QuizFinderQuestion[];
  answers: readonly string[]; // the id of the answer of each question, in order
  onEdit: (index: number) => void; // the question to open again
  onRestart: () => void;
}
