import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

const loadModule = async () => (await import("./getDraftStore")).getDraftStore;

describe("getDraftStore()", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.doUnmock("./createBrowserDraftStore");
    vi.doUnmock("./createSurveyApiRemote");
    vi.doUnmock("@/services/owner-quizzes/client/getOwnerQuizzesHttp");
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

  describe("given the store wraps the browser's store", () => {
    it("keeps the drafts of the browser and sends through the API's remote", async () => {
      const browser = createMemoryDraftStore();
      const publish = vi.fn(async () => ({
        ok: false as const,
        error: "signed-out" as const,
      }));
      const http = { name: "owner-quizzes-http" };
      const createRemote = vi.fn(() => ({
        publish,
        withdraw: vi.fn(),
        statuses: vi.fn(),
        remove: vi.fn(),
      }));
      vi.doMock("./createBrowserDraftStore", () => ({
        createBrowserDraftStore: () => ({ store: browser, isPersistent: true }),
      }));
      vi.doMock("./createSurveyApiRemote", () => ({
        createSurveyApiRemote: createRemote,
      }));
      vi.doMock("@/services/owner-quizzes/client/getOwnerQuizzesHttp", () => ({
        getOwnerQuizzesHttp: () => http,
      }));
      const getDraftStore = await loadModule();
      const draft = createTestDraft();
      const { store, isPersistent } = getDraftStore();

      await store.create(draft);
      const result = await store.requestReview(draft.id, 0);

      expect(store).not.toBe(browser);
      expect(isPersistent).toBe(true);
      expect(createRemote).toHaveBeenCalledWith(http);
      expect(publish).toHaveBeenCalledTimes(1);
      // Signed out: nothing is sent, and the draft stays a draft.
      expect(result).toEqual({ ok: false, error: "signed-out" });
      expect(await browser.load(draft.id)).toMatchObject({
        ok: true,
        draft: { status: "draft" },
      });
    });
  });
});
