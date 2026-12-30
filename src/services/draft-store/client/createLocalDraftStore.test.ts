import "fake-indexeddb/auto";

import { afterEach, describe, expect, it, vi } from "vitest";
import { keepUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/keepUnsavedEdit";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { closeOpenedDatabases } from "@/utils/vitest/draft-store/closeOpenedDatabases";
import { describeDraftStoreContract } from "@/utils/vitest/draft-store/describeDraftStoreContract";

import { createLocalDraftStore } from "./createLocalDraftStore";

let database = 0;
const createStore = () =>
  createLocalDraftStore({ dbName: `drafts-test-${(database += 1)}` });

describeDraftStoreContract("createLocalDraftStore()", createStore);

const putRaw = async (dbName: string, document: unknown) => {
  const store = createLocalDraftStore({ dbName });

  // Create the database, then overwrite the record with a raw document.
  await store.create(createTestDraft());

  const request = indexedDB.open(dbName);

  await new Promise<void>((resolve) => {
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction("drafts", "readwrite");

      transaction
        .objectStore("drafts")
        .put({ id: DRAFT_ID, document, updatedAt: "x" });
      transaction.oncomplete = () => {
        db.close();
        resolve();
      };
    };
  });

  return store;
};

describe("createLocalDraftStore()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("when a draft with an edit left unsaved is removed", () => {
    it("forgets the edit too", async () => {
      const store = createStore();

      await store.create(createTestDraft());
      keepUnsavedEdit({ draft: createTestDraft(), revision: 0 });
      await store.remove(DRAFT_ID);

      expect(localStorage).toHaveLength(0);
    });
  });

  describe("given a stored document of a newer version", () => {
    it("does not load it, and leaves it out of the list", async () => {
      const store = await putRaw("drafts-newer", {
        ...createTestDraft(),
        schemaVersion: 99,
      });

      expect(await store.load(DRAFT_ID)).toEqual({
        ok: false,
        error: "unreadable",
      });
      expect(await store.list()).toEqual([]);
      expect(await store.save(createTestDraft(), 0)).toEqual({
        ok: false,
        error: "not-found",
      });
    });
  });

  describe("given two stores on the same database, as two tabs", () => {
    it("tells the other one about a save", async () => {
      const first = createLocalDraftStore({ dbName: "drafts-tabs" });
      const second = createLocalDraftStore({ dbName: "drafts-tabs" });
      const heard = new Promise((resolve) => second.subscribe(resolve));

      await first.create(createTestDraft());

      expect(await heard).toEqual({ id: DRAFT_ID, revision: 0 });
    });
  });

  describe("given a browser that closes the database while it is in use", () => {
    it("opens it again and goes on with the stored drafts", async () => {
      const open = vi.spyOn(indexedDB, "open");
      const store = createStore();

      await store.create(createTestDraft());
      await closeOpenedDatabases(open);

      expect(await store.list()).toHaveLength(1);
      expect(await store.save(createTestDraft(), 0)).toMatchObject({
        ok: true,
      });
      expect(await store.load(DRAFT_ID)).toMatchObject({ ok: true });
      expect(open).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a browser that refuses the write", () => {
    it("answers a storage error and keeps the stored draft", async () => {
      const store = createStore();

      await store.create(createTestDraft());

      vi.spyOn(IDBObjectStore.prototype, "put").mockImplementation(() => {
        throw new DOMException("Quota exceeded", "QuotaExceededError");
      });
      vi.spyOn(IDBObjectStore.prototype, "add").mockImplementation(() => {
        throw new DOMException("Quota exceeded", "QuotaExceededError");
      });

      expect(await store.save({ ...createTestDraft(), copies: [] }, 0)).toEqual(
        {
          ok: false,
          error: "storage",
        },
      );
      expect(
        await store.create({
          ...createTestDraft(),
          id: `${DRAFT_ID.slice(0, -1)}9`,
        }),
      ).toEqual({
        ok: false,
        error: "storage",
      });

      vi.restoreAllMocks();

      const loaded = await store.load(DRAFT_ID);

      expect(loaded.ok && loaded.draft.copies).toHaveLength(1);
    });
  });
});
