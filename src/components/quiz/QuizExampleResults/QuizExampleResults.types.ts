import type { QuizExample } from "@/types/quiz-example";

export interface QuizExampleResultsProps {
  examples: QuizExample[]; // computed once for the landing page; none: no section
  slug: string; // seeds the background and names the questionnaire
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
