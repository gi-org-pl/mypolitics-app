import type { DraftSummary } from "@/types/draft-store";
import type { PublicationLink } from "@/types/survey-publish";

// A draft's line of the list with what the API holds of it: the copy, and
// the approval, which the draft store has no status for.
export const withPublication = (
  summary: DraftSummary,
  link: PublicationLink | undefined,
): DraftSummary =>
  link
    ? {
        ...summary,
        status: link.status === "approved" ? "approved" : summary.status,
        publication: { surveyId: link.surveyId, isPublic: link.isPublic },
      }
    : summary;
