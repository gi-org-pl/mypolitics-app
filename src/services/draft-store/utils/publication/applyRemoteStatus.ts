import { REOPENING_PUBLICATION_STATUSES } from "@/constants/draft-store";
import type { QuizDraftStore } from "@/types/draft-store";
import type {
  PublicationLink,
  PublicationLinks,
  RemoteStatus,
} from "@/types/survey-publish";

// Brings a draft and its link up to the status its copy has on the API. A
// copy that came back to its author while the draft waited - taken back
// elsewhere, sent back for fixes, rejected, or removed after publication -
// makes the draft editable again, with the reviewer's words. Any other change
// is only remembered in the link: the draft store has no published status of
// its own, the link gives it (`withPublication`). A copy missing from the
// account (`status` undefined) changes nothing. Returns the link as it is
// now.
export const applyRemoteStatus = async (
  local: QuizDraftStore,
  links: PublicationLinks,
  link: PublicationLink,
  status: RemoteStatus | undefined,
): Promise<PublicationLink> => {
  if (
    !status ||
    (status.status === link.status &&
      status.isPublic === link.isPublic &&
      status.reviewNote === link.reviewNote)
  )
    return link;

  const next: PublicationLink = {
    ...link,
    status: status.status,
    isPublic: status.isPublic,
    reviewNote: status.reviewNote,
  };

  if (
    REOPENING_PUBLICATION_STATUSES.includes(status.status) &&
    !REOPENING_PUBLICATION_STATUSES.includes(link.status)
  ) {
    const loaded = await local.load(link.draftId);

    if (loaded.ok && loaded.draft.status === "in_review") {
      const withdrawn = await local.withdraw(
        link.draftId,
        loaded.draft.revision,
      );

      if (withdrawn.ok && status.reviewNote)
        await local.save(
          {
            ...loaded.draft,
            status: "draft",
            revision: withdrawn.revision,
            review: { ...loaded.draft.review, note: status.reviewNote },
          },
          withdrawn.revision,
        );
    }
  }

  await links.put(next).catch(() => undefined);

  return next;
};
