import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { createDraftWithAssets } from "./createDraftWithAssets";

const setUp = () => {
  const store = createMemoryDraftStore();
  const assetIds: string[] = [];
  const build = async () => {
    assetIds.push((await store.putAsset(DRAFT_ID, new Blob(["png"]))).id);

    return createTestDraft();
  };

  return { store, assetIds, build };
};

describe("createDraftWithAssets()", () => {
  describe("given a store that takes the draft", () => {
    it("answers the draft and keeps its images", async () => {
      const { store, assetIds, build } = setUp();

      expect(await createDraftWithAssets(store, DRAFT_ID, build)).toEqual({
        ok: true,
        draft: createTestDraft(),
      });
      expect(await store.getAsset(assetIds[0])).toBeDefined();
    });
  });

  describe("given a store that refuses the draft", () => {
    it("answers the error and removes its images", async () => {
      const { store, assetIds, build } = setUp();
      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });

      expect(await createDraftWithAssets(store, DRAFT_ID, build)).toEqual({
        ok: false,
        error: "storage",
      });
      expect(await store.getAsset(assetIds[0])).toBeUndefined();
    });

    it("answers the error also when the images cannot be removed", async () => {
      const { store, build } = setUp();
      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });
      vi.spyOn(store, "remove").mockRejectedValue(new Error("blocked"));

      expect(await createDraftWithAssets(store, DRAFT_ID, build)).toEqual({
        ok: false,
        error: "storage",
      });
    });
  });

  describe("given a draft already stored under the id", () => {
    it("leaves that draft and its images alone", async () => {
      const { store, assetIds, build } = setUp();
      await createDraftWithAssets(store, DRAFT_ID, build);

      expect(await createDraftWithAssets(store, DRAFT_ID, build)).toEqual({
        ok: false,
        error: "conflict",
      });
      expect((await store.load(DRAFT_ID)).ok).toBe(true);
      expect(await store.getAsset(assetIds[0])).toBeDefined();
    });
  });

  describe("given an image the store refuses", () => {
    it("rejects and removes the images put before it", async () => {
      const { store, assetIds, build } = setUp();
      const breakOff = async () => {
        await build();

        throw new Error("quota");
      };

      await expect(
        createDraftWithAssets(store, DRAFT_ID, breakOff),
      ).rejects.toThrow("quota");
      expect(await store.getAsset(assetIds[0])).toBeUndefined();
      expect(await store.list()).toEqual([]);
    });
  });
});
