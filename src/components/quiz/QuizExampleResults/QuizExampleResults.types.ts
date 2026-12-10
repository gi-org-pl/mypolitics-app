import type { ReactNode } from "react";

import type { QuizExample } from "@/types/quiz-example";
import type { QuizStart } from "@/types/quiz-landing";

export interface QuizExampleResultsProps {
  examples: QuizExample[]; // computed once for the landing page; none: no section
  slug: string; // seeds the background
  start?: QuizStart; // where the start under the poster leads; absent: no start
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, stable between renders
  heading?: ReactNode; // another page's own words for the section; default: the quiz landing's
}
