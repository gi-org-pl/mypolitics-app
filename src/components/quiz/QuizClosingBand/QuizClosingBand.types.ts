import type { QuizStart } from "@/types/quiz-landing";

export interface QuizClosingBandProps {
  start: QuizStart; // where its action leads
  slug: string; // seeds the background and names the questionnaire
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
}
