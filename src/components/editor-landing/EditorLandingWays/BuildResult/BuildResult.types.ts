import type { QuizDraft } from "@/types/quiz-draft";

export interface BuildResultProps {
  draft: QuizDraft;
  isShown: boolean; // false: the bars wait at zero and grow when it is added
}
