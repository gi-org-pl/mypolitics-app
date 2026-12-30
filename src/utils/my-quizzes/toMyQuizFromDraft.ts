import { EDITABLE_PUBLICATION_STATUSES } from "@/constants/draft-store";
import type { DraftSummary } from "@/types/draft-store";
import type { MyQuiz, MyQuizStatus } from "@/types/my-quizzes";

const toStatus = ({
  status,
  reviewNote,
  publication,
}: DraftSummary): MyQuizStatus => {
  if (status === "in_review") return "in-review";
  if (publication?.status === "replaced") return "replaced";
  if (status === "approved")
    return publication?.isPublic ? "published" : "unlisted";
  if (publication?.status === "rejected" || publication?.status === "removed")
    return publication.status;

  return reviewNote ? "returned" : "draft";
};

const hasOpenCopy = ({ publication }: DraftSummary): boolean =>
  publication !== undefined &&
  (publication.status === "in_review" ||
    EDITABLE_PUBLICATION_STATUSES.includes(publication.status));

// A draft of this browser as an entry of the author's quiz list, with the
// status of its copy on the API once it was sent: a draft a reviewer sent
// back carries the note, a published one is listed or not, one whose newer
// version replaced it is an older version, and one whose
// copy the review rejected or removed says so, with the reason, until it is
// sent again. While the account lists that copy as published (it has the
// address of its page), the entry also names the copy and has its address. A
// copy still written or in review is marked: it is deleted with the draft.
export const toMyQuizFromDraft = (
  summary: DraftSummary,
  copy?: MyQuiz,
): MyQuiz => ({
  id: summary.id,
  source: "device",
  title: summary.title?.trim() || undefined,
  status: toStatus(summary),
  ...(summary.reviewNote ? { reviewNote: summary.reviewNote } : {}),
  changedAt: summary.updatedAt,
  questionCount: summary.questionCount,
  orientationCount: summary.orientationCount,
  ...(hasOpenCopy(summary) ? { hasAccountCopy: true } : {}),
  ...(copy?.address === undefined
    ? {}
    : { publishedId: copy.id, address: copy.address }),
});
