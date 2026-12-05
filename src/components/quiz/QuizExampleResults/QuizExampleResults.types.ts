import type { QuizExample } from "@/types/quiz-example";
import type { QuizStart } from "@/types/quiz-landing";

export interface QuizExampleResultsProps {
  examples: QuizExample[]; // at least one; computed once for the landing page
  slug: string; // seeds the background
  start?: QuizStart; // where the start under the poster leads; absent: no start
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
