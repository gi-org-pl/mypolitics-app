import { type DBSchema, type IDBPDatabase, openDB } from "idb";

import {
  DRAFT_STORE_CHANNEL,
  DRAFT_STORE_DB_NAME,
  DRAFT_STORE_DB_VERSION,
} from "@/constants/draft-store";
import { toDraftSummary } from "@/services/draft-store/utils/toDraftSummary";
import { dropUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/dropUnsavedEdit";
import type {
  DraftChangeListener,
  DraftStoreResult,
  QuizDraftStore,
} from "@/types/draft-store";
import type { QuizDraft, QuizDraftStatus } from "@/types/quiz-draft";
import { readBlobBytes } from "@/utils/file/readBlobBytes";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";

interface StoredDraft {
  id: string;
  document: unknown; // as saved: it is migrated on every read
  updatedAt: string;
}

interface StoredAsset {
  id: string;
  draftId: string;
  bytes: ArrayBuffer; // a Blob is not stored as such: not every IndexedDB keeps one
  type: string;
}

interface DraftDatabase extends DBSchema {
  drafts: { key: string; value: StoredDraft };
  assets: { key: string; value: StoredAsset; indexes: { byDraft: string } };
}

type Change = Parameters<DraftChangeListener>[0];

const readDraft = (document: unknown): QuizDraft | undefined => {
  const result = migrateQuizDraft(document);

  return result.ok ? result.draft : undefined;
};

// The draft store of the browser: drafts and their images in IndexedDB, so
// they outlive the page but stay on this device. Every read migrates the
// stored document; a draft another tab saves is announced on a
// BroadcastChannel, so an open editor finds out before its next save.
export const createLocalDraftStore = (
  options: { dbName?: string; now?: () => Date } = {},
): QuizDraftStore => {
  const { dbName = DRAFT_STORE_DB_NAME, now = () => new Date() } = options;
  const listeners = new Set<DraftChangeListener>();
  const channel =
    typeof BroadcastChannel === "undefined"
      ? undefined
      : new BroadcastChannel(DRAFT_STORE_CHANNEL);
  let database: Promise<IDBPDatabase<DraftDatabase>> | undefined;

  // The database is opened once and shared. An open that fails - a blocked
  // upgrade, private mode, a full disk - is not kept, and neither is a
  // connection the browser closes later on its own: the next call opens again,
  // so a passing failure does not last until the page is reloaded.
  const open = () => {
    database ??= openDB<DraftDatabase>(dbName, DRAFT_STORE_DB_VERSION, {
      upgrade(db) {
        db.createObjectStore("drafts", { keyPath: "id" });
        db.createObjectStore("assets", { keyPath: "id" }).createIndex(
          "byDraft",
          "draftId",
        );
      },
      terminated() {
        database = undefined;
      },
    }).catch((error: unknown) => {
      database = undefined;
      throw error;
    });

    return database;
  };

  // A listener that throws is its own problem: the write has happened, and
  // every other listener, and every other tab, is still told.
  const notify = (change: Change, fromOtherTab = false) => {
    for (const listener of listeners) {
      try {
        listener(change);
      } catch {
        // ignored on purpose
      }
    }

    if (!fromOtherTab) channel?.postMessage(change);
  };

  channel?.addEventListener("message", (event: MessageEvent<Change>) =>
    notify(event.data, true),
  );

  // Reads the stored draft, checks the revision and the status, and writes
  // the next version - all in one transaction, so two tabs cannot both win.
  const update = async (
    id: string,
    expectedRevision: number,
    change: (stored: QuizDraft) => QuizDraft | DraftStoreResult,
  ): Promise<DraftStoreResult> => {
    try {
      const transaction = (await open()).transaction("drafts", "readwrite");
      const stored = await transaction.store.get(id);
      const draft = stored && readDraft(stored.document);

      if (!draft) {
        await transaction.done;

        return { ok: false, error: "not-found" };
      }

      if (draft.revision !== expectedRevision) {
        await transaction.done;

        return { ok: false, error: "conflict", revision: draft.revision };
      }

      const next = change(draft);

      if ("ok" in next) {
        await transaction.done;

        return next;
      }

      const revision = expectedRevision + 1;

      await transaction.store.put({
        id,
        document: { ...next, revision },
        updatedAt: now().toISOString(),
      });
      await transaction.done;
      notify({ id, revision });

      return { ok: true, revision };
    } catch {
      return { ok: false, error: "storage" };
    }
  };

  const changeStatus = (
    id: string,
    expectedRevision: number,
    from: QuizDraftStatus,
    to: QuizDraftStatus,
  ) =>
    update(id, expectedRevision, (draft) =>
      draft.status === from
        ? { ...draft, status: to }
        : {
            ok: false,
            error: from === "draft" ? "in-review" : "not-in-review",
          },
    );

  return {
    list: async () => {
      const stored = await (await open()).getAll("drafts");

      return stored
        .flatMap(({ document, updatedAt }) => {
          const draft = readDraft(document);

          return draft ? [toDraftSummary(draft, updatedAt)] : [];
        })
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    },

    load: async (id) => {
      try {
        const stored = await (await open()).get("drafts", id);

        if (!stored) return { ok: false, error: "not-found" };

        const draft = readDraft(stored.document);

        return draft ? { ok: true, draft } : { ok: false, error: "unreadable" };
      } catch {
        return { ok: false, error: "storage" };
      }
    },

    create: async (draft) => {
      try {
        const transaction = (await open()).transaction("drafts", "readwrite");
        const stored = await transaction.store.get(draft.id);

        if (stored) {
          await transaction.done;

          return {
            ok: false,
            error: "conflict",
            revision: readDraft(stored.document)?.revision,
          };
        }

        await transaction.store.add({
          id: draft.id,
          document: draft,
          updatedAt: now().toISOString(),
        });
        await transaction.done;
        notify({ id: draft.id, revision: draft.revision });

        return { ok: true, revision: draft.revision };
      } catch {
        return { ok: false, error: "storage" };
      }
    },

    save: (draft, expectedRevision) =>
      update(draft.id, expectedRevision, (stored) =>
        stored.status === "in_review"
          ? { ok: false, error: "in-review" }
          : { ...draft, status: stored.status },
      ),

    remove: async (id) => {
      const db = await open();
      const transaction = db.transaction(["drafts", "assets"], "readwrite");
      const assetIds = await transaction
        .objectStore("assets")
        .index("byDraft")
        .getAllKeys(id);

      await Promise.all([
        transaction.objectStore("drafts").delete(id),
        ...assetIds.map((assetId) =>
          transaction.objectStore("assets").delete(assetId),
        ),
      ]);
      await transaction.done;
      dropUnsavedEdit(id);
      notify({ id });

      return undefined;
    },

    requestReview: (id, expectedRevision) =>
      changeStatus(id, expectedRevision, "draft", "in_review"),

    withdraw: (id, expectedRevision) =>
      changeStatus(id, expectedRevision, "in_review", "draft"),

    putAsset: async (draftId, file) => {
      const id = createDraftId();

      await (await open()).put("assets", {
        id,
        draftId,
        bytes: await readBlobBytes(file),
        type: file.type,
      });

      return { id, uri: `local:${id}` };
    },

    getAsset: async (assetId) => {
      const asset = await (await open()).get("assets", assetId);

      return asset && new Blob([asset.bytes], { type: asset.type });
    },

    subscribe: (listener) => {
      listeners.add(listener);

      return () => listeners.delete(listener);
    },
  };
};
