import type { QuizDraft } from "@/types/quiz-draft";

export interface EditorLandingQuestionProps {
  draft: QuizDraft;
  index: number; // the question shown, from 0
}
