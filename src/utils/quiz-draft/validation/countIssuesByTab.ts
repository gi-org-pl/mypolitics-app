import type { QuizDraftIssue, QuizDraftTab } from "@/types/quiz-draft";

// How many issues each tab has, for the neutral counts on the tabs.
export const countIssuesByTab = (
  issues: readonly QuizDraftIssue[],
): Record<QuizDraftTab, number> => {
  const counts: Record<QuizDraftTab, number> = {
    basics: 0,
    questions: 0,
    results: 0,
  };

  for (const { tab } of issues) {
    counts[tab] += 1;
  }

  return counts;
};
