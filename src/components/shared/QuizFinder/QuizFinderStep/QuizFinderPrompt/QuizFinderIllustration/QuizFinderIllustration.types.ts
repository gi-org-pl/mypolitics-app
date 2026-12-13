import type { QuizOptionIcon } from "@/types/quiz-filters";

export interface QuizFinderIllustrationProps {
  icons: readonly QuizOptionIcon[]; // in the order of the answers
}
