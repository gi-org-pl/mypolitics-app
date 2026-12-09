import type { ReactNode } from "react";

import type { QuizCardEntry } from "@/types/quiz-catalogue";

export interface EduQuizzesProps {
  heading: ReactNode;
  quizzes: QuizCardEntry[];
}
