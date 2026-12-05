import { describe, expect, it } from "vitest";

import type { QuizDraftStore } from "@/types/draft-store";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

// The behaviour every draft store must have, whatever keeps the drafts. Each
// adapter's own test calls this with a factory of a fresh, empty store.
export const describeDraftStoreContract = (
  name: string,
  createStore: () => QuizDraftStore,
): void => {
  describe(`${name} - draft store contract`, () => {
    const createWithDraft = async () => {
      const store = createStore();

      await store.create(createTestDraft());

      return store;
    };

    describe("given a created draft", () => {
      it("loads it back equal, and lists it", async () => {
        const store = await createWithDraft();

        expect(await store.load(DRAFT_ID)).toEqual({
          ok: true,
          draft: createTestDraft(),
        });
        expect(
          (await store.list()).map(({ id, title, status }) => ({
            id,
            title,
            status,
          })),
        ).toEqual([
          { id: DRAFT_ID, title: "Jakie miasto chcesz?", status: "draft" },
        ]);
      });

      it("does not change when the caller changes its own copy", async () => {
        const store = createStore();
        const draft = createTestDraft();

        await store.create(draft);
        draft.copies = [];

        const loaded = await store.load(DRAFT_ID);

        expect(loaded.ok && loaded.draft.copies).toHaveLength(1);
      });
    });

    describe("when a draft is created with an id the store already has", () => {
      it("answers a conflict and keeps the stored draft", async () => {
        const store = await createWithDraft();

        await store.save({ ...createTestDraft(), copies: [] }, 0);

        expect(await store.create(createTestDraft())).toEqual({
          ok: false,
          error: "conflict",
          revision: 1,
        });

        const loaded = await store.load(DRAFT_ID);

        expect(
          loaded.ok && [loaded.draft.revision, loaded.draft.copies],
        ).toEqual([1, []]);
      });
    });

    describe("given a subscriber that throws", () => {
      it("does not stop the write, nor the other subscribers", async () => {
        const store = createStore();
        const heard: unknown[] = [];

        store.subscribe(() => {
          throw new Error("broken listener");
        });
        store.subscribe((change) => heard.push(change));

        expect(await store.create(createTestDraft())).toEqual({
          ok: true,
          revision: 0,
        });

        const ref = await store.putAsset(DRAFT_ID, new Blob(["a"]));

        await store.remove(DRAFT_ID);

        expect(heard).toEqual([
          { id: DRAFT_ID, revision: 0 },
          { id: DRAFT_ID },
        ]);
        expect(await store.getAsset(ref.id)).toBeUndefined();
      });
    });

    describe("given an id the store does not have", () => {
      it("answers not-found", async () => {
        const store = createStore();

        expect(await store.load("x")).toEqual({
          ok: false,
          error: "not-found",
        });
        expect(await store.save(createTestDraft(), 0)).toEqual({
          ok: false,
          error: "not-found",
        });
        expect(await store.requestReview("x", 0)).toEqual({
          ok: false,
          error: "not-found",
        });
      });
    });

    describe("when a draft is saved with the current revision", () => {
      it("stores it and raises the revision by one", async () => {
        const store = await createWithDraft();
        const draft = { ...createTestDraft(), copies: [] };

        expect(await store.save(draft, 0)).toEqual({ ok: true, revision: 1 });

        const loaded = await store.load(DRAFT_ID);

        expect(
          loaded.ok && [loaded.draft.revision, loaded.draft.copies],
        ).toEqual([1, []]);
      });
    });

    describe("when a draft is saved with an older revision", () => {
      it("answers a conflict with the stored revision and writes nothing", async () => {
        const store = await createWithDraft();

        await store.save(createTestDraft(), 0);

        expect(
          await store.save({ ...createTestDraft(), copies: [] }, 0),
        ).toEqual({
          ok: false,
          error: "conflict",
          revision: 1,
        });

        const loaded = await store.load(DRAFT_ID);

        expect(loaded.ok && loaded.draft.copies).toHaveLength(1);
      });
    });

    describe("when a draft is sent for review", () => {
      it("is in review, takes no saves, and can be withdrawn", async () => {
        const store = await createWithDraft();

        expect(await store.requestReview(DRAFT_ID, 0)).toEqual({
          ok: true,
          revision: 1,
        });
        expect(await store.save(createTestDraft(), 1)).toEqual({
          ok: false,
          error: "in-review",
        });
        expect(await store.requestReview(DRAFT_ID, 1)).toEqual({
          ok: false,
          error: "in-review",
        });
        expect(await store.withdraw(DRAFT_ID, 1)).toEqual({
          ok: true,
          revision: 2,
        });
        expect(await store.withdraw(DRAFT_ID, 2)).toEqual({
          ok: false,
          error: "not-in-review",
        });

        const loaded = await store.load(DRAFT_ID);

        expect(loaded.ok && loaded.draft.status).toBe("draft");
      });

      it("answers a conflict when another save came first", async () => {
        const store = await createWithDraft();

        await store.save(createTestDraft(), 0);

        expect(await store.requestReview(DRAFT_ID, 0)).toEqual({
          ok: false,
          error: "conflict",
          revision: 1,
        });
      });
    });

    describe("given a subscriber", () => {
      it("is told about every write and removal, until it unsubscribes", async () => {
        const store = createStore();
        const changes: unknown[] = [];
        const unsubscribe = store.subscribe((change) => changes.push(change));

        await store.create(createTestDraft());
        await store.save(createTestDraft(), 0);
        await store.remove(DRAFT_ID);
        unsubscribe();
        await store.create(createTestDraft());

        expect(changes).toEqual([
          { id: DRAFT_ID, revision: 0 },
          { id: DRAFT_ID, revision: 1 },
          { id: DRAFT_ID },
        ]);
      });
    });

    describe("given an asset of a draft", () => {
      it("returns the file, and removes it with the draft", async () => {
        const store = await createWithDraft();
        const file = new Blob(["png"], { type: "image/png" });
        const ref = await store.putAsset(DRAFT_ID, file);

        expect(ref.uri).toBe(`local:${ref.id}`);
        expect((await store.getAsset(ref.id))?.size).toBe(file.size);

        await store.remove(DRAFT_ID);

        expect(await store.getAsset(ref.id)).toBeUndefined();
        expect(await store.load(DRAFT_ID)).toEqual({
          ok: false,
          error: "not-found",
        });
        expect(await store.list()).toEqual([]);
      });
    });
  });
};
