import type { QuizStart } from "@/types/quiz-landing";
import type { Survey } from "@/types/survey";

export interface QuizLandingBandProps {
  survey: Survey; // a migrated quiz
  slug: string; // the slug of the address: picks the background and the logo
  start?: QuizStart; // where the band's start leads; absent: no start
}

// One fact of the quiz, as a chip shows it.
export interface QuizFact {
  key: "questions" | "time" | "takers";
  icon: string; // the address of its icon
  label: string;
}
