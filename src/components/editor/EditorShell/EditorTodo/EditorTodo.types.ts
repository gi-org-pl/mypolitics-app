import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";

export interface EditorTodoProps {
  issues: readonly QuizDraftIssue[];
  draft: QuizDraft;
  className?: string; // where the shell places it in its header
  onSelect: (issue: QuizDraftIssue) => void; // go to the place of the issue
}
