import type { MouseEvent, ReactNode } from "react";

import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface EditorLandingHeroProps {
  title: ReactNode;
  lead: ReactNode; // the paragraph's first sentence, bold
  text: ReactNode; // the rest of the paragraph
  quizzes: QuizCardEntry[]; // their orientations peek from the bottom edge
  slug: string; // seeds the band's picture
  onStart: (event: MouseEvent<HTMLAnchorElement>) => void; // a press of the start, which leads to the editor's new quiz
}
