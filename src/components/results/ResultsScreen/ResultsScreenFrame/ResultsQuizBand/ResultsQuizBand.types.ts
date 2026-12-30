import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { QuizStart } from "@/types/quiz-landing";
import type { QuizLogo } from "@/types/quiz-logo";
import type { ShortResults } from "@/types/short-results";

export interface ResultsQuizBandProps {
  background: QuizBackgroundSource; // of the quiz; keep it stable between renders
  name?: string; // the quiz's name, as the API sends it
  logo?: QuizLogo; // the quiz's logo, drawn in white in place of the name
  start?: QuizStart; // where taking the quiz again leads; absent: no action
  shortResults?: ShortResults; // what the picture of the result is drawn from; absent: no download
  fileName?: string; // of that picture
  tags?: readonly string[]; // of the quiz, for the marking on that picture
}
