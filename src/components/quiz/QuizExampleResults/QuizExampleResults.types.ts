import type { QuizExample } from "@/types/quiz-example";

export interface QuizExampleResultsProps {
  examples: QuizExample[]; // at least one; computed once for the landing page
  slug: string; // seeds the background and names the questionnaire
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
