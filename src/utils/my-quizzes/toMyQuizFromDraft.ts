import { EDITABLE_PUBLICATION_STATUSES } from "@/constants/draft-store";
import type { DraftSummary } from "@/types/draft-store";
import type { MyQuiz, MyQuizStatus, MyQuizVersion } from "@/types/my-quizzes";

import { getMyQuizKey } from "./getMyQuizKey";

// The statuses of a quiz that was published: a draft read from it is its next
// version, while one read from any other quiz starts a quiz of its own.
const PUBLISHED_STATUSES: readonly MyQuizStatus[] = [
  "published",
  "unlisted",
  "replaced",
];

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

const toVersion = (
  { id, source }: DraftSummary,
  copy?: MyQuiz,
  original?: MyQuiz,
): MyQuizVersion | undefined => {
  if (copy?.version) return copy.version;
  if (!source || !original || !PUBLISHED_STATUSES.includes(original.status))
    return undefined;

  return {
    id: getMyQuizKey({ source: "device", id }),
    previousVersionId: original.id,
    createdAt: source.importedAt,
  };
};

// A draft of this browser as an entry of the author's quiz list, with the
// status of its copy on the API once it was sent: a draft a reviewer sent
// back carries the note, a published one is listed or not, one whose newer
// version replaced it is an older version, and one whose copy the review
// rejected or removed says so, with the reason, until it is sent again. While
// the account lists that copy as published (it has the address of its page),
// the entry also names the copy and has its address. A copy still written or
// in review is marked: it is deleted with the draft. The draft is the version
// its copy is; without a listed copy, the next version of the published quiz of
// the account it was read from (`original`), or else a quiz of its own.
export const toMyQuizFromDraft = (
  summary: DraftSummary,
  copy?: MyQuiz,
  original?: MyQuiz,
): MyQuiz => {
  const version = toVersion(summary, copy, original);

  return {
    id: summary.id,
    source: "device",
    title: summary.title?.trim() || undefined,
    status: toStatus(summary),
    ...(summary.reviewNote ? { reviewNote: summary.reviewNote } : {}),
    changedAt: summary.updatedAt,
    questionCount: summary.questionCount,
    orientationCount: summary.orientationCount,
    ...(version && { version }),
    ...(hasOpenCopy(summary) ? { hasAccountCopy: true } : {}),
    ...(copy?.address === undefined
      ? {}
      : { publishedId: copy.id, address: copy.address }),
  };
};
