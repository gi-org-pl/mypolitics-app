export type QuizStartLinkAppearance = "primary" | "light" | "bar" | "band";

import type { QuizStart } from "@/types/quiz-landing";

export interface QuizStartLinkProps {
  start: QuizStart; // the questionnaire in this app, or the quiz in the legacy app
  appearance?: QuizStartLinkAppearance; // primary: 56 px on a light surface; light: 56 px white on a dark band; bar: 48 px across the sticky bar; band: the short start of the slim band over a result, white, a 48 px disc on a phone
  isWatched?: boolean; // false: the sticky bar does not give way to this link (the bar's own)
}
