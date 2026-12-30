import type { OrientationGroup } from "@/types/orientation";
import type { QuizDraft } from "@/types/quiz-draft";

export interface BuildQuestionProps {
  draft: QuizDraft;
  groups: readonly OrientationGroup[];
  onChange: (draft: QuizDraft) => void;
}
