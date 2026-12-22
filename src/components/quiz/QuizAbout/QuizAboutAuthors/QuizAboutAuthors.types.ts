import type { QuizAuthor } from "@/types/survey";

export interface QuizAboutAuthorsProps {
  authors: readonly QuizAuthor[];
  isBesideText: boolean; // the description leads, and this is the column beside it
}
