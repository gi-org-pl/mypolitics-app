import type { QuizDraft } from "@/types/quiz-draft";

export interface StartQuestionPickProps {
  source: QuizDraft;
  questionIds: readonly string[]; // picked
  onChange: (ids: string[]) => void;
}
