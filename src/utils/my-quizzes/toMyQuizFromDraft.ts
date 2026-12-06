import type { DraftSummary } from "@/types/draft-store";
import type { MyQuiz } from "@/types/my-quizzes";

// A draft of this browser as an entry of the author's quiz list. A draft
// sent for review here waits as the editor shows it, until the API takes
// drafts.
export const toMyQuizFromDraft = (summary: DraftSummary): MyQuiz => ({
  id: summary.id,
  source: "device",
  title: summary.title || undefined,
  status: summary.status === "in_review" ? "in-review" : "draft",
  changedAt: summary.updatedAt,
  questionCount: summary.questionCount,
  orientationCount: summary.orientationCount,
});
