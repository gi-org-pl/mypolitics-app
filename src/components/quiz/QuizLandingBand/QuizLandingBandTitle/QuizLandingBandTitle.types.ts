import type { QuizLogo } from "@/types/quiz-logo";

export interface QuizLandingBandTitleProps {
  name?: string | undefined; // the quiz's name, as the API sends it
  logo?: QuizLogo | undefined; // the quiz's logo, drawn in white in place of the name
}
