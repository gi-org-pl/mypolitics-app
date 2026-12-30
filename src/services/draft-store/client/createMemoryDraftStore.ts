import { toDraftSummary } from "@/services/draft-store/utils/toDraftSummary";
import type {
  DraftAssetRef,
  DraftChangeListener,
  DraftStoreResult,
  DraftSummary,
  QuizDraftStore,
} from "@/types/draft-store";
import type { QuizDraft, QuizDraftStatus } from "@/types/quiz-draft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

interface Stored {
  draft: QuizDraft;
  updatedAt: string;
}

// A store that keeps drafts in memory only, for tests and Storybook, and as
// the fallback when the browser offers no storage. Nothing outlives the page.
export const createMemoryDraftStore = (
  now: () => Date = () => new Date(),
): QuizDraftStore => {
  const drafts = new Map<string, Stored>();
  const assets = new Map<string, { draftId: string; file: Blob }>();
  const listeners = new Set<DraftChangeListener>();
  // A listener that throws is its own problem: the write has happened, and
  // every other listener is still told.
  const notify = (change: Parameters<DraftChangeListener>[0]) => {
    for (const listener of listeners) {
      try {
        listener(change);
      } catch {
        // ignored on purpose
      }
    }
  };

  const write = (draft: QuizDraft, revision: number): DraftStoreResult => {
    drafts.set(draft.id, {
      draft: structuredClone({ ...draft, revision }),
      updatedAt: now().toISOString(),
    });
    notify({ id: draft.id, revision });

    return { ok: true, revision };
  };

  const changeStatus = (
    id: string,
    expectedRevision: number,
    from: QuizDraftStatus,
    to: QuizDraftStatus,
  ): DraftStoreResult => {
    const stored = drafts.get(id);

    if (!stored) return { ok: false, error: "not-found" };
    if (stored.draft.revision !== expectedRevision) {
      return { ok: false, error: "conflict", revision: stored.draft.revision };
    }
    if (stored.draft.status !== from) {
      return {
        ok: false,
        error: from === "draft" ? "in-review" : "not-in-review",
      };
    }

    return write({ ...stored.draft, status: to }, expectedRevision + 1);
  };

  return {
    list: async (): Promise<DraftSummary[]> =>
      [...drafts.values()]
        .map(({ draft, updatedAt }) => toDraftSummary(draft, updatedAt))
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),

    load: async (id) => {
      const stored = drafts.get(id);

      return stored
        ? { ok: true, draft: structuredClone(stored.draft) }
        : { ok: false, error: "not-found" };
    },

    create: async (draft) => {
      const stored = drafts.get(draft.id);

      return stored
        ? { ok: false, error: "conflict", revision: stored.draft.revision }
        : write(draft, draft.revision);
    },

    save: async (draft, expectedRevision) => {
      const stored = drafts.get(draft.id);

      if (!stored) return { ok: false, error: "not-found" };
      if (stored.draft.revision !== expectedRevision) {
        return {
          ok: false,
          error: "conflict",
          revision: stored.draft.revision,
        };
      }
      if (stored.draft.status === "in_review") {
        return { ok: false, error: "in-review" };
      }

      return write(
        { ...draft, status: stored.draft.status },
        expectedRevision + 1,
      );
    },

    remove: async (id) => {
      drafts.delete(id);
      notify({ id });

      for (const [assetId, asset] of assets) {
        if (asset.draftId === id) assets.delete(assetId);
      }

      return undefined;
    },

    requestReview: async (id, expectedRevision) =>
      changeStatus(id, expectedRevision, "draft", "in_review"),

    withdraw: async (id, expectedRevision) =>
      changeStatus(id, expectedRevision, "in_review", "draft"),

    putAsset: async (draftId, file): Promise<DraftAssetRef> => {
      const id = createDraftId();

      assets.set(id, { draftId, file });

      return { id, uri: `local:${id}` };
    },

    getAsset: async (assetId) => assets.get(assetId)?.file,

    subscribe: (listener) => {
      listeners.add(listener);

      return () => listeners.delete(listener);
    },
  };
};
