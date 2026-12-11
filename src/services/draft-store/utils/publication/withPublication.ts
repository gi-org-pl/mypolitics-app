import { PUBLISHED_PUBLICATION_STATUSES } from "@/constants/draft-store";
import type { DraftSummary } from "@/types/draft-store";
import type { PublicationLink } from "@/types/survey-publish";

// A draft's line of the list with what the API holds of it: the copy and
// its status - publication, which the draft store has no status of its own
// for, and the end of a review that closed the copy for good.
export const withPublication = (
  summary: DraftSummary,
  link: PublicationLink | undefined,
): DraftSummary =>
  link
    ? {
        ...summary,
        status: PUBLISHED_PUBLICATION_STATUSES.includes(link.status)
          ? "approved"
          : summary.status,
        publication: {
          surveyId: link.surveyId,
          isPublic: link.isPublic,
          status: link.status,
        },
      }
    : summary;
