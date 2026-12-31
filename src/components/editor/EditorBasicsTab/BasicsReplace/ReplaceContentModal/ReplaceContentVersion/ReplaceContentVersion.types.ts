import type { QuizDraft } from "@/types/quiz-draft";

export interface ReplaceContentVersionProps {
  label: string; // which of the two it is
  draft: QuizDraft;
}
