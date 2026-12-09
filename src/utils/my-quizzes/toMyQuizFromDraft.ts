import type { DraftSummary } from "@/types/draft-store";
import type { MyQuiz, MyQuizStatus } from "@/types/my-quizzes";

const toStatus = ({
  status,
  reviewNote,
  publication,
}: DraftSummary): MyQuizStatus => {
  if (status === "in_review") return "in-review";
  if (status === "approved")
    return publication?.isPublic ? "published" : "unlisted";

  return reviewNote ? "returned" : "draft";
};

// A draft of this browser as an entry of the author's quiz list, with the
// status of its copy on the API once it was sent: a draft a reviewer
// returned carries the note, an approved one is published or unlisted.
export const toMyQuizFromDraft = (summary: DraftSummary): MyQuiz => ({
  id: summary.id,
  source: "device",
  title: summary.title || undefined,
  status: toStatus(summary),
  ...(summary.reviewNote ? { reviewNote: summary.reviewNote } : {}),
  changedAt: summary.updatedAt,
  questionCount: summary.questionCount,
  orientationCount: summary.orientationCount,
});
