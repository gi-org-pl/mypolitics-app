import {
  ACCOUNT_PULL_TIMEOUT_MS,
  EDITABLE_PUBLICATION_STATUSES,
  PUBLICATION_STATUS_TIMEOUT_MS,
  PUBLISHED_PUBLICATION_STATUSES,
  REOPENING_PUBLICATION_STATUSES,
} from "@/constants/draft-store";
import { toDraftReviewProblems } from "@/services/draft-store/utils/account-sync/toDraftReviewProblems";
import { toPulledDraft } from "@/services/draft-store/utils/account-sync/toPulledDraft";
import { AccountUnreachableError } from "@/services/draft-store/utils/publication/AccountUnreachableError";
import { applyRemoteStatus } from "@/services/draft-store/utils/publication/applyRemoteStatus";
import { toKeptCopyReason } from "@/services/draft-store/utils/publication/toKeptCopyReason";
import { toLinkedPublication } from "@/services/draft-store/utils/publication/toLinkedPublication";
import { withPublication } from "@/services/draft-store/utils/publication/withPublication";
import type {
  AccountSyncState,
  DraftStoreError,
  DraftStoreResult,
  KeptCopyReason,
  QuizDraftStore,
} from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import type {
  CopyState,
  DraftRemote,
  PublicationLink,
  PublicationLinks,
  PublicationStatus,
  RemoteError,
  RemoteResult,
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
  "not-ready": "not-ready", // the API lists what the quiz lacks
  "moved-on": "account-conflict", // the author picks the version to keep
};

// Where a save to the account that did not go through leaves the copy. No
// account to keep it on - no session, a quiz the save may not go to, a
// language the API does not have, a draft without a title - is "off"; no
// answer is "offline"; a copy another device may have changed is a
// "conflict"; any other refusal is "failed".
const SYNC_STATES: Partial<Record<RemoteError, AccountSyncState>> = {
  "signed-out": "off",
  forbidden: "off",
  language: "off",
  untitled: "off",
  unreachable: "offline",
  "moved-on": "conflict",
};

// The statuses of a copy another device may have moved it to while this
// browser was away: still being written, or sent for review.
const MOVABLE_STATUSES: readonly PublicationStatus[] = [
  ...EDITABLE_PUBLICATION_STATUSES,
  "in_review",
];

// Whether another device changed the content of the account's copy since this
// browser last wrote it.
const hasOtherContent = (link: PublicationLink, copy: CopyState): boolean =>
  MOVABLE_STATUSES.includes(copy.status) &&
  link.fingerprint !== undefined &&
  copy.fingerprint !== link.fingerprint;

// Whether the account's copy is no longer the one this browser last wrote:
// another device changed its content, or sent it for review.
const hasMovedOn = (link: PublicationLink, copy: CopyState): boolean =>
  copy.status === "in_review" || hasOtherContent(link, copy);

// Whether the account has every change of the stored draft. After a save
// which left out what the API would refuse, it lacks some.
const isSynced = (draft: QuizDraft, link: PublicationLink): boolean =>
  link.sent !== null &&
  link.attempt === undefined &&
  !link.isPartial &&
  link.syncedRevision === draft.revision;

// The draft store of the editor once it talks to the API: the browser's
// store keeps every draft and its edits, and the account of a signed-in
// person keeps a copy of the draft, brought up to date as it is edited
// (`syncToAccount`) and sent for review from there. A link per draft
// (`links`) remembers the copy. Opening a sent draft reads the copy's status
// first, and the list reads the statuses once it has given the drafts: a
// quiz sent back, rejected or removed is a draft again, with the reviewer's
// words; a published one is read-only. Another
// device may change the copy too: opening the draft takes its version while
// this browser has no changes of its own (`pullFromAccount`), and a save or
// a send over it stops with a conflict. Everything that writes the copy of
// one draft runs one after another, so a save and a send never both make a
// survey for it.
export const createPublishingDraftStore = (
  local: QuizDraftStore,
  remote: DraftRemote,
  links: PublicationLinks,
): QuizDraftStore => {
  const queues = new Map<string, Promise<void>>();

  // Runs a task on one draft's copy once the tasks before it have ended,
  // done or not.
  const inTurn = <Value>(
    id: string,
    task: () => Promise<Value>,
  ): Promise<Value> => {
    const result = (queues.get(id) ?? Promise.resolve()).then(task);
    const settled = result.then(
      () => undefined,
      () => undefined,
    );

    queues.set(id, settled);
    void settled.then(() => {
      if (queues.get(id) === settled) queues.delete(id);
    });

    return result;
  };

  // The statuses of the known copies; nothing when the API does not give
  // them in a short time.
  const readStatuses = async (known: PublicationLink[]) => {
    const statuses = await withTimeout(
      remote.statuses(known.map(({ surveyId }) => surveyId)),
      PUBLICATION_STATUS_TIMEOUT_MS,
      undefined,
    ).catch(() => undefined);

    return statuses?.ok ? statuses.value : undefined;
  };

  // Brings one draft and its link up to the status its copy has on the API.
  const sync = async (link: PublicationLink): Promise<PublicationLink> => {
    const statuses = await readStatuses([link]);

    return statuses
      ? applyRemoteStatus(
          local,
          links,
          link,
          statuses.find(({ surveyId }) => surveyId === link.surveyId),
        )
      : link;
  };

  const readLink = async (id: string) => links.get(id).catch(() => undefined);
  const readLinks = async () => links.list().catch(() => []);

  // Brings every listed draft up to its copy's status and says whether the
  // list is out of date. The author works on the drafts meanwhile, so each
  // waits for its turn, and one whose copy moved on here since the question
  // is left as it is.
  const syncListed = async (known: PublicationLink[]): Promise<boolean> => {
    if (known.length === 0) return false;

    const statuses = await readStatuses(known);

    if (!statuses) return false;

    const changes = await Promise.all(
      known.map(({ draftId, surveyId, status }) =>
        inTurn(draftId, async () => {
          const link = await readLink(draftId);

          if (link?.surveyId !== surveyId || link.status !== status)
            return true;

          const synced = await applyRemoteStatus(
            local,
            links,
            link,
            statuses.find((remoteStatus) => remoteStatus.surveyId === surveyId),
          );

          return synced !== link;
        }),
      ),
    );

    return changes.includes(true);
  };

  // The drafts, each with its copy as this browser knows it.
  const listWith = async (known: PublicationLink[]) => {
    const summaries = await local.list();

    return summaries.map((summary) =>
      withPublication(
        summary,
        known.find(({ draftId }) => draftId === summary.id),
      ),
    );
  };

  // Whether the account still holds a copy as this browser last knew it.
  const isAsLeft = async ({ surveyId, fingerprint }: PublicationLink) =>
    fingerprint !== undefined &&
    (await remote.inspect(surveyId))?.fingerprint === fingerprint;

  // Whether another device changed a copy this browser knows whole, asked
  // before the copy is written over. A copy known to wait for review may be
  // one this browser sent, so only its content tells, also after a write
  // that broke off. One that cannot be read counts as unchanged.
  const isChangedElsewhere = async (link: PublicationLink) => {
    if (!link.sent || !MOVABLE_STATUSES.includes(link.status)) return false;
    if (link.attempt && link.status !== "in_review") return false;

    const copy = await remote.inspect(link.surveyId);

    if (!copy) return false;

    return link.status === "in_review"
      ? hasOtherContent(link, copy)
      : hasMovedOn(link, copy);
  };

  // Takes back a copy whose link the browser did not store: it does not stay
  // in review, and a new survey is deleted, so the next write does not leave
  // the account with a second one.
  const undo = async (
    previous: PublicationLink | undefined,
    copy: PublicationLink,
  ) => {
    let draftCopy = copy;

    if (copy.status === "in_review") {
      const withdrawn = await remote.withdraw(copy);

      if (!withdrawn.ok) return;

      draftCopy = withdrawn.value;
    }
    if (previous?.surveyId !== copy.surveyId) await remote.remove(draftCopy);
  };

  // Remembers a copy written for the draft at `revision`. A copy that
  // replaced one the account can still delete - a draft or one sent back,
  // left behind because it could not be brought up to date - deletes it, so
  // the account does not keep a second draft of the quiz. A copy that was
  // never whole goes only while it is as this browser left it: another
  // device may have written to it since. Rejects, with the copy taken back,
  // when the browser does not store the link.
  const keepCopy = async (
    previous: PublicationLink | undefined,
    copy: PublicationLink,
    revision: number,
  ) => {
    const isReplaced =
      previous !== undefined &&
      previous.surveyId !== copy.surveyId &&
      EDITABLE_PUBLICATION_STATUSES.includes(previous.status) &&
      (previous.sent !== null || (await isAsLeft(previous)));
    const isRemoved =
      isReplaced &&
      (await remote.remove(previous).then(
        (result) => result.ok,
        () => false,
      ));

    try {
      await links.put({
        ...copy,
        syncedRevision: revision,
        ...(isRemoved && {
          orphanedSurveyIds: copy.orphanedSurveyIds.filter(
            (surveyId) => surveyId !== previous.surveyId,
          ),
        }),
      });
    } catch (error) {
      await undo(previous, copy).catch(() => undefined);

      throw error;
    }
  };

  // Remembers a copy while the draft at `revision` is still being written to
  // it: when the page is left before the write ends, the next write goes on
  // with that survey instead of making a second one, and does not take its
  // content for another device's change.
  const keepProgress = (revision: number) => (progress: PublicationLink) => {
    links.put({ ...progress, syncedRevision: revision }).catch(() => undefined);
  };

  // What is left of a write that did not go through: the copy as far as it
  // got, so the next write knows what to replace.
  const keepFailure = async (failure: RemoteResult<unknown>) => {
    if (!failure.ok && failure.link)
      await links.put(failure.link).catch(() => undefined);
  };

  // Takes the account's version of the copy into the draft stored here: its
  // content, with the draft's id and revision, and the copy's status - a
  // copy sent for review makes the draft wait for review too. The link then
  // says the account has the draft as it is.
  const pull = async (
    stored: QuizDraft,
    link: PublicationLink,
  ): Promise<QuizDraft | undefined> => {
    const [read, copy] = await Promise.all([
      remote.read(link.surveyId),
      remote.inspect(link.surveyId),
    ]);

    if (!read.ok || !copy) return undefined;

    const linked = toLinkedPublication(read.value, link.surveyId);

    if (!linked) return undefined;

    const saved = await local.save(
      toPulledDraft(stored, read.value),
      stored.revision,
    );

    if (!saved.ok) return undefined;

    const waiting =
      copy.status === "in_review"
        ? await local.requestReview(stored.id, saved.revision)
        : saved;

    await links.put({
      ...linked,
      draftId: stored.id,
      accountId: link.accountId,
      status: copy.status,
      isPublic: link.isPublic,
      reviewNote: link.reviewNote,
      orphanedSurveyIds: link.orphanedSurveyIds,
      syncedRevision: waiting.ok ? waiting.revision : saved.revision,
      fingerprint: copy.fingerprint,
    });

    const pulled = await local.load(stored.id);

    return pulled.ok ? pulled.draft : undefined;
  };

  const store = {
    ...local,

    // A draft that cannot be linked to its survey is not kept: unlinked,
    // its next send would make a new survey instead of updating this one.
    createLinked: async (draft, surveyId) => {
      const created = await local.create(draft);

      if (!created.ok) return created;

      const link = toLinkedPublication(draft, surveyId);
      const copy = link && (await remote.inspect(surveyId));
      const isLinked =
        link !== undefined &&
        (await links
          .put({
            ...link,
            syncedRevision: created.revision,
            fingerprint: copy?.fingerprint,
          })
          .then(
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

      // The version is made, and may be public already, so the draft is not
      // one to send again, even when the browser does not store its link.
      await links.put(sent.value).catch(() => undefined);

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

    // The drafts never wait for the API: they come with the statuses this
    // browser knows, and once more when the API has given others.
    list: async (onStatusChange) => {
      const known = await readLinks();
      const listed = await listWith(known);

      if (onStatusChange)
        void syncListed(known)
          .then(async (isChanged) => {
            if (isChanged) onStatusChange(await listWith(await readLinks()));
          })
          .catch(() => undefined);

      return listed;
    },

    load: async (id) => {
      const link = await readLink(id);
      const synced = link && (await sync(link));
      const loaded = await local.load(id);

      return loaded.ok &&
        synced &&
        PUBLISHED_PUBLICATION_STATUSES.includes(synced.status)
        ? { ok: true, draft: { ...loaded.draft, status: "approved" } }
        : loaded;
    },

    remove: async (id) => {
      const link = await readLink(id);

      // A copy waiting for review is taken back first, then an open copy is
      // deleted from the account, so it does not come back on the list as a
      // draft of its own. A published, rejected or removed copy stays: the
      // API keeps it. Only a copy the API could not be asked about keeps the
      // draft and its link, so deleting can be tried again. After any answer
      // the draft goes: a copy that is gone is no obstacle, and one the API
      // refuses to delete stays there, which the answer says.
      let copy = link;
      let refusedWithdrawal: RemoteError | undefined;
      let keptCopy: KeptCopyReason | undefined;

      if (copy?.status === "in_review") {
        const withdrawn = await remote.withdraw(copy).catch(() => undefined);

        if (!withdrawn || (!withdrawn.ok && withdrawn.error === "unreachable"))
          throw new AccountUnreachableError();

        // Remembered at once, so a retry after a failed delete does not try
        // to take back a copy that is a draft already.
        if (withdrawn.ok) {
          copy = withdrawn.value;
          await links.put(copy).catch(() => undefined);
        } else refusedWithdrawal = withdrawn.error;
      }
      if (copy && MOVABLE_STATUSES.includes(copy.status)) {
        const removed = await remote.remove(copy).catch(() => undefined);

        if (!removed || (!removed.ok && removed.error === "unreachable"))
          throw new AccountUnreachableError();

        // A copy that could not be taken back is no draft to delete: the
        // reason it stays is what kept it in review.
        if (!removed.ok)
          keptCopy = toKeptCopyReason(
            removed.error === "not-draft"
              ? (refusedWithdrawal ?? removed.error)
              : removed.error,
          );
      }
      if (link) await links.remove(id).catch(() => undefined);

      await local.remove(id);

      return keptCopy;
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
      let link = stored && (await sync(stored));

      if (link && (await isChangedElsewhere(link)))
        return { ok: false, error: "account-conflict" };

      // A copy still in review behind an editable draft is one an earlier
      // send could not take back: it is taken back now, so this send
      // updates it instead of leaving it in the queue for a new survey.
      if (link?.status === "in_review") {
        const withdrawn = await remote.withdraw(link);

        if (!withdrawn.ok) return { ok: false, error: "remote" };

        link = withdrawn.value;
        await links.put(link).catch(() => undefined);
      }

      const sent = await remote.publish(
        loaded.draft,
        link,
        keepProgress(expectedRevision),
      );

      if (!sent.ok) {
        // A quiz the API finds incomplete is on the account as it is here:
        // only its status did not change.
        if (sent.error === "not-ready" && sent.link)
          await keepCopy(link, sent.link, expectedRevision).catch(
            () => undefined,
          );
        else await keepFailure(sent);

        return {
          ok: false,
          error: SEND_ERRORS[sent.error] ?? "remote",
          ...(sent.problems && {
            problems: toDraftReviewProblems(sent.problems, sent.link ?? link),
          }),
        };
      }

      try {
        await keepCopy(link, sent.value, expectedRevision);
      } catch {
        return { ok: false, error: "storage" };
      }

      const result = await local.requestReview(id, expectedRevision);

      // The draft changed here while the copy was sent: the copy goes back
      // to being a draft, so the API does not review what the author is
      // still changing. If the API refuses that too, the link keeps the copy
      // in review, and the next send takes it back first.
      if (!result.ok) {
        const withdrawn = await remote.withdraw(sent.value);

        if (withdrawn.ok)
          await links.put(withdrawn.value).catch(() => undefined);
      }

      return result;
    },

    withdraw: async (id, expectedRevision) => {
      const stored = await readLink(id);
      const link = stored && (await sync(stored));

      if (link?.status === "in_review") {
        const withdrawn = await remote.withdraw(link);

        // The draft stays waiting while its copy does: an edit here would
        // not reach what the reviewers see.
        if (!withdrawn.ok) return { ok: false, error: "remote" };

        // A link the browser does not store is brought up to date when the
        // copy's status is read next.
        await links.put(withdrawn.value).catch(() => undefined);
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
  } satisfies QuizDraftStore;

  return {
    ...store,

    // Every write of the copy of one draft waits for the one before it.
    publishNewVersion: (id, expectedRevision, reason) =>
      inTurn(id, () => store.publishNewVersion(id, expectedRevision, reason)),
    remove: (id) => inTurn(id, () => store.remove(id)),
    requestReview: (id, expectedRevision) =>
      inTurn(id, () => store.requestReview(id, expectedRevision)),
    withdraw: (id, expectedRevision) =>
      inTurn(id, () => store.withdraw(id, expectedRevision)),

    // Without asking the API: a draft with an open copy the account has
    // every change of is "saved", one whose changes the account lacks
    // "pending". A draft made here and never changed since (revision 0)
    // is "pending" too: making it was its first change. Any other draft -
    // one waiting for review, one whose copy the review has, one kept only
    // here, or sent, before the account kept drafts as they are edited - is
    // "off" until its next change.
    readAccountSync: async (id) => {
      const [loaded, link] = await Promise.all([local.load(id), readLink(id)]);

      if (!loaded.ok || loaded.draft.status !== "draft") return "off";
      if (!link) return loaded.draft.revision === 0 ? "pending" : "off";
      if (
        !EDITABLE_PUBLICATION_STATUSES.includes(link.status) ||
        link.syncedRevision === undefined
      )
        return "off";

      return isSynced(loaded.draft, link) ? "saved" : "pending";
    },

    // Writes the stored draft to the account: a new survey the first time,
    // and after the review closed the last one; the open copy in place
    // after that, with only what changed. A copy waiting for review or
    // published is left to the review. The account is asked first whether
    // another device changed the copy since, also one that now waits for
    // review: then this browser stops with a conflict rather than mixing the
    // two. For a copy a write broke off on, the write itself asks.
    syncToAccount: (id) =>
      inTurn(id, async (): Promise<AccountSyncState> => {
        const loaded = await local.load(id);

        if (!loaded.ok || loaded.draft.status !== "draft") return "off";

        const { draft } = loaded;
        const link = await readLink(id);

        const isOpen =
          !link || REOPENING_PUBLICATION_STATUSES.includes(link.status);

        if (link && isOpen && isSynced(draft, link)) return "saved";
        if (link && (await isChangedElsewhere(link))) return "conflict";
        if (!isOpen) return "off";

        const saved = await remote.save(
          draft,
          link,
          keepProgress(draft.revision),
        );

        if (!saved.ok) {
          await keepFailure(saved);

          return SYNC_STATES[saved.error] ?? "failed";
        }

        await keepCopy(link, saved.value, draft.revision);

        return "saved";
      }).catch((): AccountSyncState => "failed"),

    // Asks the account first: only a copy that moved on is read, and a
    // draft that opens waits for that question a short time only.
    pullFromAccount: async (id, isForced = false) => {
      const [loaded, link] = await Promise.all([local.load(id), readLink(id)]);

      if (!loaded.ok || loaded.draft.status !== "draft" || !link?.sent)
        return undefined;

      if (!isForced) {
        if (!isSynced(loaded.draft, link)) return undefined;

        const copy = await withTimeout(
          remote.inspect(link.surveyId),
          PUBLICATION_STATUS_TIMEOUT_MS,
          undefined,
        ).catch(() => undefined);

        if (!copy || !hasMovedOn(link, copy)) return undefined;
      }

      const pulling = inTurn(id, () => pull(loaded.draft, link)).catch(
        () => undefined,
      );

      // A draft that opens does not wait long: when the account's version
      // comes later, its save in this browser reaches the open editor as a
      // change of the stored draft, which it offers to load.
      return isForced
        ? pulling
        : withTimeout(pulling, ACCOUNT_PULL_TIMEOUT_MS, undefined);
    },
  };
};
