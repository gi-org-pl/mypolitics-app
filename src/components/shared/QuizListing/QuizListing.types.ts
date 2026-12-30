import type { ReactNode } from "react";

import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";
import type { QuizListingState } from "@/types/quiz-list";

export interface QuizListingProps {
  heading: ReactNode; // the heading of the list: its level depends on the page
  status: QuizCatalogueStatus; // where the list of quizzes is
  listing: QuizListingState;
  skeleton: ReactNode; // the shapes of the cards while the quizzes are read
  children: ReactNode; // the cards, drawn when any quiz matches
  onRetry: () => void; // reads a list that could not be read again
}
