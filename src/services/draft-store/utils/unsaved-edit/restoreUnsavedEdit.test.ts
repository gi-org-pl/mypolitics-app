import { afterEach, describe, expect, it } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { keepUnsavedEdit } from "./keepUnsavedEdit";
import { readUnsavedEdit } from "./readUnsavedEdit";
import { restoreUnsavedEdit } from "./restoreUnsavedEdit";

const titled = (value: string) => ({
  ...createTestDraft(),
  copies: [{ key: "title", lang: "pl", value }],
});

const createStore = async () => {
  const store = createMemoryDraftStore();

  await store.create(createTestDraft());

  return store;
};

// Opens the draft, and says its title and revision and whether the edit is
// still kept.
const open = async (store: QuizDraftStore, accountId?: string) => {
  const result = await restoreUnsavedEdit(
    store,
    DRAFT_ID,
    await store.load(DRAFT_ID),
    accountId,
  );

  return {
    title: result.ok ? result.draft.copies[0]?.value : result.error,
    revision: result.ok ? result.draft.revision : undefined,
    isKept: readUnsavedEdit(DRAFT_ID) !== undefined,
  };
};

const STORED_TITLE = "Jakie miasto chcesz?";

describe("restoreUnsavedEdit()", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given no edit", () => {
    it("answers with the draft as it was read", async () => {
      expect(await open(await createStore())).toEqual({
        title: STORED_TITLE,
        revision: 0,
        isKept: false,
      });
    });
  });

  describe("given an edit made on the stored draft", () => {
    it("saves it and forgets it", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });

      expect(await open(store)).toEqual({
        title: "A",
        revision: 1,
        isKept: false,
      });
      expect(await open(store)).toMatchObject({ title: "A", revision: 1 });
    });
  });

  describe("given a draft saved after the edit was made", () => {
    it("keeps the saved draft and drops the edit", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });
      await store.save(titled("Newer"), 0);

      expect(await open(store)).toEqual({
        title: "Newer",
        revision: 1,
        isKept: false,
      });
    });
  });

  describe("given an edit made while a save was on its way", () => {
    it("follows that save when it was stored", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("AB"), revision: 0 }, titled("A"));
      await store.save(titled("A"), 0);

      expect(await open(store)).toEqual({
        title: "AB",
        revision: 2,
        isKept: false,
      });
    });

    it("is dropped when another save was stored instead", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("AB"), revision: 0 }, titled("A"));
      await store.save(titled("Newer"), 0);

      expect(await open(store)).toMatchObject({
        title: "Newer",
        isKept: false,
      });
    });
  });

  describe("given a draft saved between the reading and the restoring", () => {
    it("keeps the saved draft", async () => {
      const store = await createStore();
      const loaded = await store.load(DRAFT_ID);

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });
      await store.save(titled("Newer"), 0);

      const result = await restoreUnsavedEdit(
        store,
        DRAFT_ID,
        loaded,
        undefined,
      );

      expect(result.ok && result.draft.copies[0].value).toBe("Newer");
      expect(readUnsavedEdit(DRAFT_ID)).toBeUndefined();
    });
  });

  describe("given a removed draft", () => {
    it("does not bring it back, and drops the edit", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });
      await store.remove(DRAFT_ID);

      expect(await open(store)).toMatchObject({
        title: "not-found",
        isKept: false,
      });
      expect(await store.list()).toEqual([]);
    });
  });

  describe("given a draft sent for review since", () => {
    it("leaves the draft as it was sent and drops the edit", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });
      await store.requestReview(DRAFT_ID, 0);

      expect(await open(store)).toMatchObject({
        title: STORED_TITLE,
        isKept: false,
      });
    });
  });

  describe("given an edit of another account", () => {
    it("does not take it over, and keeps it for that account", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0, accountId: "one" });

      expect(await open(store, "two")).toEqual({
        title: STORED_TITLE,
        revision: 0,
        isKept: true,
      });
      expect(await open(store, "one")).toMatchObject({
        title: "A",
        isKept: false,
      });
    });
  });

  describe.each([
    ["made signed in and opened signed out", "one", undefined],
    ["made signed out and opened signed in", undefined, "one"],
  ])("given an edit %s", (_, madeBy, openedBy) => {
    it("saves it", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0, accountId: madeBy });

      expect(await open(store, openedBy)).toMatchObject({ title: "A" });
    });
  });

  describe("when the browser refuses the save", () => {
    it("opens the stored draft and keeps the edit for the next time", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });

      expect(
        await open({
          ...store,
          save: async () => ({ ok: false, error: "storage" }),
        }),
      ).toEqual({ title: STORED_TITLE, revision: 0, isKept: true });
      expect(await open(store)).toMatchObject({ title: "A" });
    });
  });

  describe("when the stored draft cannot be read", () => {
    it("says so and keeps the edit", async () => {
      const store = await createStore();

      keepUnsavedEdit({ draft: titled("A"), revision: 0 });

      expect(
        await open({
          ...store,
          load: async () => ({ ok: false, error: "storage" }),
        }),
      ).toMatchObject({ title: "storage", isKept: true });
    });
  });
});
