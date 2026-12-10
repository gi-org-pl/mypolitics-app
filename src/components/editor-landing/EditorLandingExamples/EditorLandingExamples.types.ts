import type { ReactNode } from "react";

import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface EditorLandingExamplesProps {
  heading: ReactNode;
  quizzes: QuizCardEntry[];
}
