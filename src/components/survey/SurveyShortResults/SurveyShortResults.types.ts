import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { ShortResults } from "@/types/short-results";

export interface SurveyShortResultsProps {
  results?: ShortResults; // absent = the result is still being read
  hasFailed?: boolean; // the result could not be read
  quizName: string;
  background: QuizBackgroundSource; // of the quiz, for the card
  tags?: readonly string[]; // of the quiz, for the marking on the card
  fileName: string; // of the downloaded picture
  onRetry: () => void; // read the result again
  onSeeResults: () => void; // open the full result
}
