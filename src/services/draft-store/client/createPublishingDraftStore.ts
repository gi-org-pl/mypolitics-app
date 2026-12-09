import {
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
  admin: "admin-account", // an admin's new survey would have no owner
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
  // Reads the account's statuses and applies those that changed. Waits a
  // short time only: a slow API must not hold up the drafts.
  const sync = async (known: PublicationLink[]): Promise<PublicationLink[]> => {
    if (known.length === 0) return known;

    const statuses = await withTimeout(
      remote.statuses(),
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

      // A copy waiting for review is taken back, so it does not stay in the
      // reviewers' queue with no draft behind it. The copy itself stays on
      // the account: the API cannot delete a survey. A copy the API does not
      // take back keeps the draft and its link, so deleting can be tried
      // again; the list says the delete failed.
      if (link?.status === "in_review") {
        const withdrawn = await remote.withdraw(link).catch(() => undefined);

        if (!withdrawn?.ok)
          throw new Error("The copy in review was not taken back");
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
