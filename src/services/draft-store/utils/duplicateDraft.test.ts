import { describe, expect, it, vi } from "vitest";

import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { duplicateDraft } from "./duplicateDraft";

const COPY_ID = "00000000-0000-4000-8000-0000000000cc";
const ASSET_ID = "00000000-0000-4000-8000-0000000000ab";
const NOW = () => new Date("2026-12-06T09:00:00.000Z");
const OPTIONS = {
  toCopyTitle: (title: string) => `${title} (kopia)`,
  createId: () => COPY_ID,
  now: NOW,
};

const storeDraft = async (
  store: ReturnType<typeof createMemoryDraftStore>,
  change: (draft: QuizDraft) => QuizDraft = (draft) => draft,
) => {
  const ref = await store.putAsset(
    DRAFT_ID,
    new Blob(["png"], { type: "image/png" }),
  );
  const draft = change({
    ...createTestDraft(),
    assets: [
      {
        id: ASSET_ID,
        mime: "image/png",
        width: 1200,
        height: 630,
        uri: ref.uri,
      },
      {
        id: "00000000-0000-4000-8000-0000000000ad",
        mime: "image/png",
        width: 64,
        height: 64,
        uri: "https://cdn.example.org/logo.png",
      },
    ],
    config: [{ key: "image.banner", value: ASSET_ID }],
  });

  await store.create(draft);

  return draft;
};

describe("duplicateDraft()", () => {
  describe("given a stored draft with a local image", () => {
    it("stores a new draft with the title marked as a copy", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy).toMatchObject({
        id: COPY_ID,
        revision: 0,
        status: "draft",
        source: {
          kind: "copy",
          ref: DRAFT_ID,
          importedAt: "2026-12-06T09:00:00.000Z",
        },
      });
      expect(copy?.copies).toContainEqual({
        key: "title",
        lang: "pl",
        value: "Jakie miasto chcesz? (kopia)",
      });
      expect((await store.list()).map(({ id }) => id)).toContain(COPY_ID);
    });

    it("gives the copy its own image, which outlives the source", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);
      const local = copy?.assets.find(({ uri }) => uri.startsWith("local:"));

      expect(local?.id).not.toBe(ASSET_ID);
      expect(copy?.config).toEqual([{ key: "image.banner", value: local?.id }]);
      await store.remove(DRAFT_ID);
      expect(
        await store.getAsset(local?.uri.slice("local:".length) ?? ""),
      ).toBeInstanceOf(Blob);
    });

    it("keeps an image at an address as it is", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy?.assets).toContainEqual(
        expect.objectContaining({ uri: "https://cdn.example.org/logo.png" }),
      );
    });
  });

  describe("given a draft that waits for review with a note", () => {
    it("makes the copy a draft without the review", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store, (draft) => ({
        ...draft,
        status: "in_review",
        review: { note: "Pytanie 4.", submittedAt: "2026-12-05T09:00:00.000Z" },
      }));

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy?.status).toBe("draft");
      expect(copy).not.toHaveProperty("review");
    });
  });

  describe("given a title as long as a title can be", () => {
    it("still marks the copy", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store, (draft) => ({
        ...draft,
        copies: [
          {
            key: "title",
            lang: "pl",
            value: "a".repeat(QUIZ_TITLE_MAX_LENGTH),
          },
        ],
      }));

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy?.copies[0].value).toMatch(/^a+ \(kopia\)$/);
    });
  });

  describe("given a draft without a title", () => {
    it("leaves the copy without one", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store, (draft) => ({ ...draft, copies: [] }));

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy?.copies).toEqual([]);
    });
  });

  describe("given a draft that is not stored", () => {
    it("gives nothing and stores nothing", async () => {
      const store = createMemoryDraftStore();

      expect(await duplicateDraft(store, DRAFT_ID, OPTIONS)).toBeUndefined();
      expect(await store.list()).toEqual([]);
    });
  });

  describe("given a store that refuses the copy", () => {
    it("gives nothing and keeps no image of the copy", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);
      const putAsset = vi.spyOn(store, "putAsset");
      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });

      expect(await duplicateDraft(store, DRAFT_ID, OPTIONS)).toBeUndefined();

      const { id } = await putAsset.mock.results[0].value;

      expect(await store.getAsset(id)).toBeUndefined();
    });
  });

  describe("given no id maker or clock", () => {
    it("makes a new id and stamps the copy now", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);

      const copy = await duplicateDraft(store, DRAFT_ID, {
        toCopyTitle: (title: string) => `${title} (kopia)`,
      });

      expect(copy?.id).toMatch(/^[0-9a-f-]{36}$/);
      expect(copy?.id).not.toBe(DRAFT_ID);
      expect(copy?.source?.importedAt).toEqual(expect.any(String));
    });
  });

  describe("given a local image whose file is gone", () => {
    it("leaves the image out of the copy", async () => {
      const store = createMemoryDraftStore();
      await storeDraft(store);
      vi.spyOn(store, "getAsset").mockResolvedValue(undefined);

      const copy = await duplicateDraft(store, DRAFT_ID, OPTIONS);

      expect(copy?.assets.map(({ uri }) => uri)).toEqual([
        "https://cdn.example.org/logo.png",
      ]);
      expect(copy?.config).toEqual([]);
    });
  });
});
