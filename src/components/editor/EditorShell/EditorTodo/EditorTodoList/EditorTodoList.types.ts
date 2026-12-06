import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";

export interface EditorTodoListProps {
  id: string; // the button that opens the list controls this id
  issues: readonly QuizDraftIssue[];
  draft: QuizDraft;
  onSelect: (issue: QuizDraftIssue) => void;
  onClose: () => void;
}
