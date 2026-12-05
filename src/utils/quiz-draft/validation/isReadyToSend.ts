import type { QuizDraftIssue } from "@/types/quiz-draft";

// A draft can be sent for review when no issue blocks it; soft limits warn
// only.
export const isReadyToSend = (issues: readonly QuizDraftIssue[]): boolean =>
  issues.every(({ blocking }) => !blocking);
