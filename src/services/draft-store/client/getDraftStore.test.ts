import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

const loadModule = async () => (await import("./getDraftStore")).getDraftStore;

describe("getDraftStore()", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given two pages asking for the store", () => {
    it("gives both the same store", async () => {
      const getDraftStore = await loadModule();

      expect(getDraftStore().store).toBe(getDraftStore().store);
    });
  });

  describe("given a browser without IndexedDB", () => {
    it("keeps a draft saved through one call visible through the next", async () => {
      vi.stubGlobal("indexedDB", undefined);
      const getDraftStore = await loadModule();
      const draft = createTestDraft();

      await getDraftStore().store.create(draft);

      expect(getDraftStore().isPersistent).toBe(false);
      expect((await getDraftStore().store.list()).map(({ id }) => id)).toEqual([
        draft.id,
      ]);
    });
  });
});
