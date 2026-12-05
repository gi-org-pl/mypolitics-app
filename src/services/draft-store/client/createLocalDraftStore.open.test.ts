import "fake-indexeddb/auto";

import { openDB } from "idb";
import { describe, expect, it, vi } from "vitest";

import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { createLocalDraftStore } from "./createLocalDraftStore";

vi.mock("idb", async (importOriginal) => {
  const original = await importOriginal<typeof import("idb")>();

  return { ...original, openDB: vi.fn(original.openDB) };
});

describe("createLocalDraftStore(), opening and listing", () => {
  describe("when the database fails to open once", () => {
    it("reports the failure, then works on the next call", async () => {
      vi.mocked(openDB).mockRejectedValueOnce(new Error("blocked"));
      const store = createLocalDraftStore({ dbName: "failing-once" });
      const draft = createTestDraft();

      expect(await store.load(draft.id)).toEqual({
        ok: false,
        error: "storage",
      });
      expect(await store.create(draft)).toEqual({
        ok: true,
        revision: draft.revision,
      });
      expect((await store.load(draft.id)).ok).toBe(true);
    });
  });

  describe("given two drafts saved at different times", () => {
    it("lists the newer first", async () => {
      let time = 0;
      const store = createLocalDraftStore({
        dbName: "two-drafts",
        now: () => new Date((time += 1000)),
      });
      const older = { ...createTestDraft(), id: createDraftId() };
      const newer = { ...createTestDraft(), id: createDraftId() };

      await store.create(older);
      await store.create(newer);

      expect((await store.list()).map(({ id }) => id)).toEqual([
        newer.id,
        older.id,
      ]);
    });
  });
});
