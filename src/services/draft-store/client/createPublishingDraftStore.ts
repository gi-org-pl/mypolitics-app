import {
  EDITABLE_PUBLICATION_STATUSES,
  PUBLICATION_STATUS_TIMEOUT_MS,
  PUBLISHED_PUBLICATION_STATUSES,
} from "@/constants/draft-store";
import { applyRemoteStatus } from "@/services/draft-store/utils/publication/applyRemoteStatus";
import { toLinkedPublication } from "@/services/draft-store/utils/publication/toLinkedPublication";
import { withPublication } from "@/services/draft-store/utils/publication/withPublication";
import type {
  DraftStoreError,
  DraftStoreResult,
  QuizDraftStore,
} from "@/types/draft-store";
import type {
  DraftRemote,
  PublicationLink,
  PublicationLinks,
  RemoteError,
} from "@/types/survey-publish";
import { withTimeout } from "@/utils/async/withTimeout";

// What a send the API did not take tells the editor. The draft stays a
// draft in every case: a review exists only on the API, so nothing waits
// for one in this browser alone. Any other refusal is "remote".
const SEND_ERRORS: Partial<Record<RemoteError, DraftStoreError>> = {
  language: "unsupported-language",
  "signed-out": "signed-out", // a send needs an account
  "source-changed": "source-changed", // the quiz to replace changed meanwhile
  "languages-changed": "languages-changed", // a version keeps the quiz's languages
  "in-use": "in-use", // the API copy still uses what the draft removed
};

// The draft store of the editor once it talks to the API: the browser's
// store stays the source of truth for every draft and its edits, and the API
// gets a copy of a draft when it is sent for review. A link per draft
// (`links`) remembers the copy. Opening a sent draft, and the list, read
// the copy's status first: a quiz sent back, rejected or removed is a draft
// again, with the reviewer's words; a published one is read-only.
export const createPublishingDraftStore = (
  local: QuizDraftStore,
  remote: DraftRemote,
  links: PublicationLinks,
): QuizDraftStore => {
  // Reads the statuses of the known copies and applies those that changed. Waits a
  // short time only: a slow API must not hold up the drafts.
  const sync = async (known: PublicationLink[]): Promise<PublicationLink[]> => {
    if (known.length === 0) return known;

    const statuses = await withTimeout(
      remote.statuses(known.map(({ surveyId }) => surveyId)),
      PUBLICATION_STATUS_TIMEOUT_MS,
      undefined,
    ).catch(() => undefined);

    if (!statuses?.ok) return known;

    return Promise.all(
      known.map((link) =>
        applyRemoteStatus(
          local,
          links,
          link,
          statuses.value.find(({ surveyId }) => surveyId === link.surveyId),
        ),
      ),
    );
  };

  const readLink = async (id: string) => links.get(id).catch(() => undefined);

  return {
    ...local,

    // A draft that cannot be linked to its survey is not kept: unlinked,
    // its next send would make a new survey instead of updating this one.
    createLinked: async (draft, surveyId) => {
      const created = await local.create(draft);

      if (!created.ok) return created;

      const link = toLinkedPublication(draft, surveyId);
      const isLinked =
        link !== undefined &&
        (await links.put(link).then(
          () => true,
          () => false,
        ));

      if (isLinked) return created;

      await local.remove(draft.id).catch(() => undefined);

      return {
        ok: false,
        error: link ? "storage" : "unsupported-language",
      };
    },

    // A draft read from the API that was never sent can replace the quiz it
    // was read from; one with a copy of its own is that copy's draft.
    readVersionTarget: async (id) => {
      const [loaded, link] = await Promise.all([local.load(id), readLink(id)]);

      if (
        !loaded.ok ||
        link ||
        loaded.draft.status !== "draft" ||
        loaded.draft.source?.kind !== "api"
      )
        return undefined;

      return remote
        .versionTarget(loaded.draft.source.ref)
        .catch(() => undefined);
    },

    // The draft becomes the new version's draft: linked to it, and waiting
    // for review - or published, which its link says.
    publishNewVersion: async (id, expectedRevision, reason) => {
      const loaded = await local.load(id);

      if (!loaded.ok)
        return {
          ok: false,
          error: loaded.error === "unreadable" ? "not-found" : loaded.error,
        };
      if (loaded.draft.revision !== expectedRevision)
        return { ok: false, error: "conflict" };
      if (loaded.draft.status !== "draft")
        return { ok: false, error: "in-review" };
      if (loaded.draft.source?.kind !== "api")
        return { ok: false, error: "remote" };

      const sent = await remote.publishVersion(
        loaded.draft,
        loaded.draft.source.ref,
        reason,
      );

      if (!sent.ok)
        return {
          ok: false,
          error: SEND_ERRORS[sent.error] ?? "remote",
          ...(sent.ownerAssigned && { ownerAssigned: true }),
        };

      await links.put(sent.value);

      const result = await local.requestReview(id, expectedRevision);

      return result.ok
        ? {
            ok: true,
            revision: result.revision,
            surveyId: sent.value.surveyId,
            status: sent.value.status,
          }
        : result;
    },

    readPublication: async (id) => {
      const link = await readLink(id);

      return (
        link && {
          surveyId: link.surveyId,
          isPublic: link.isPublic,
          status: link.status,
        }
      );
    },

    list: async () => {
      const known = await sync(await links.list().catch(() => []));
      const summaries = await local.list();

      return summaries.map((summary) =>
        withPublication(
          summary,
          known.find(({ draftId }) => draftId === summary.id),
        ),
      );
    },

    load: async (id) => {
      const link = await readLink(id);
      const [synced] = link ? await sync([link]) : [];
      const loaded = await local.load(id);

      return loaded.ok &&
        synced &&
        PUBLISHED_PUBLICATION_STATUSES.includes(synced.status)
        ? { ok: true, draft: { ...loaded.draft, status: "approved" } }
        : loaded;
    },

    remove: async (id) => {
      const link = await readLink(id);

      // A copy waiting for review is taken back first, and a copy that is a
      // draft then - or was sent back for fixes - is deleted from the
      // account, so it does not come back on the list as a draft of its own.
      // A published, rejected or removed copy stays: the API keeps it. When
      // the API cannot be reached, or does not take back a copy in review,
      // the draft and its link stay, so deleting can be tried again; the
      // list says the delete failed. When the API refuses the delete (the
      // copy is no longer a draft, it is not this account's, or there is no
      // session), the copy stays and the draft goes all the same - a retry
      // would get the same answer.
      let copy = link;

      if (copy?.status === "in_review") {
        const withdrawn = await remote.withdraw(copy).catch(() => undefined);

        if (!withdrawn?.ok)
          throw new Error("The copy in review was not taken back");

        // Remembered at once, so a retry after a failed delete does not try
        // to take back a copy that is a draft already.
        copy = withdrawn.value;
        await links.put(copy).catch(() => undefined);
      }
      if (copy && EDITABLE_PUBLICATION_STATUSES.includes(copy.status)) {
        const removed = await remote.remove(copy).catch(() => undefined);

        if (!removed || (!removed.ok && removed.error === "unreachable"))
          throw new Error("The copy on the account was not deleted");
      }
      if (link) await links.remove(id).catch(() => undefined);

      await local.remove(id);
    },

    requestReview: async (id, expectedRevision): Promise<DraftStoreResult> => {
      const loaded = await local.load(id);

      if (
        !loaded.ok ||
        loaded.draft.status !== "draft" ||
        loaded.draft.revision !== expectedRevision
      )
        return local.requestReview(id, expectedRevision);

      const stored = await readLink(id);
      let [link] = stored ? await sync([stored]) : [];

      // A copy still in review behind an editable draft is one an earlier
      // send could not take back: it is taken back now, so this send
      // updates it instead of leaving it in the queue for a new survey.
      if (link?.status === "in_review") {
        const withdrawn = await remote.withdraw(link);

        if (!withdrawn.ok) return { ok: false, error: "remote" };

        link = withdrawn.value;
        await links.put(link);
      }

      const sent = await remote.publish(loaded.draft, link);

      if (!sent.ok) {
        if (sent.link) await links.put(sent.link).catch(() => undefined);

        return { ok: false, error: SEND_ERRORS[sent.error] ?? "remote" };
      }

      await links.put(sent.value);

      const result = await local.requestReview(id, expectedRevision);

      // The draft changed here while the copy was sent: the copy goes back
      // to being a draft, so the API does not review what the author is
      // still changing. If the API refuses that too, the link keeps the copy
      // in review, and the next send takes it back first.
      if (!result.ok) {
        const withdrawn = await remote.withdraw(sent.value);

        if (withdrawn.ok) await links.put(withdrawn.value);
      }

      return result;
    },

    withdraw: async (id, expectedRevision) => {
      const stored = await readLink(id);
      const [link] = stored ? await sync([stored]) : [];

      if (link?.status === "in_review") {
        const withdrawn = await remote.withdraw(link);

        // The draft stays waiting while its copy does: an edit here would
        // not reach what the reviewers see.
        if (!withdrawn.ok) return { ok: false, error: "remote" };

        await links.put(withdrawn.value);
      }

      // A reviewer returned the copy before the author took it back: the
      // status read above already made the draft editable (and raised its
      // revision with the note), so the withdrawal is done.
      if (stored?.status === "in_review" && link?.status !== "in_review") {
        const loaded = await local.load(id);

        if (loaded.ok && loaded.draft.status === "draft")
          return { ok: true, revision: loaded.draft.revision };
      }

      return local.withdraw(id, expectedRevision);
    },
  };
};
