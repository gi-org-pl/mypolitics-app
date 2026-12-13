import type { QuizLogo } from "@/types/quiz-logo";

// The size of the title: the heading of a quiz's landing page, or the name
// of the quiz in the slim band over a page about it (a result), where the
// page's heading is something else.
export type QuizLandingBandTitleSize = "hero" | "slim";

export interface QuizLandingBandTitleProps {
  name?: string | undefined; // the quiz's name, as the API sends it
  logo?: QuizLogo | undefined; // the quiz's logo, drawn in white in place of the name
  size?: QuizLandingBandTitleSize; // hero by default
}
