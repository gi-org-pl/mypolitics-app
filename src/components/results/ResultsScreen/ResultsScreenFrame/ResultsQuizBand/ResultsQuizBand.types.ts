import type { QuizStart } from "@/types/quiz-landing";
import type { QuizLogo } from "@/types/quiz-logo";

export interface ResultsQuizBandProps {
  seed: string; // the quiz's address, or its identifier: picks the background
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations; keep the array stable between renders
  name?: string; // the quiz's name, as the API sends it
  logo?: QuizLogo; // the quiz's logo, drawn in white in place of the name
  start?: QuizStart; // where taking the quiz again leads; absent: no action
}
