import type { QuizDraftStore } from "@/types/draft-store";
import type {
  PublicationLink,
  PublicationLinks,
  RemoteStatus,
} from "@/types/survey-publish";

// Brings a draft and its link up to the status its copy has on the API. A
// copy that went back to being a draft while the draft waited - a reviewer
// returned it, or it was withdrawn elsewhere - makes the draft editable
// again, with the reviewer's note. Any other change is only remembered in
// the link: the draft store has no approved status of its own, the link
// gives it (`withPublication`). A copy missing from the account (`status`
// undefined) changes nothing. Returns the link as it is now.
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

  if (status.status === "draft" && link.status === "in_review") {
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
