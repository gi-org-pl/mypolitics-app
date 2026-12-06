import type { ReactNode } from "react";

export interface HomeFirstQuestionResultProps {
  slug: string; // the quiz: where "Dalej" goes on
  answerId: string; // the answer given, saved for the quiz's session
  questionsLeft: number;
  map?: ReactNode; // the map of views with the dot: a square left of the text
}
