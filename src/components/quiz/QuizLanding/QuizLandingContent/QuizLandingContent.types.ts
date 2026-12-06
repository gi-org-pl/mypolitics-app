import type { QuizStart } from "@/types/quiz-landing";
import type { Survey } from "@/types/survey";

export interface QuizLandingContentProps {
  survey: Survey; // the quiz, as much of it as the app holds
  slug: string;
  start?: QuizStart; // where its starts lead; absent: no start
}
