import { describe, expect, it } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { copyDraftAssets } from "./copyDraftAssets";

const NEW_DRAFT = "00000000-0000-4000-8000-0000000000aa";
const REMOTE_ASSET = "00000000-0000-4000-8000-0000000000b2";
const MISSING_ASSET = "00000000-0000-4000-8000-0000000000b3";

const asset = (id: string, uri: string) => ({
  id,
  mime: "image/png",
  width: 10,
  height: 10,
  uri,
});

describe("copyDraftAssets()", () => {
  describe("given a draft with no assets", () => {
    it("returns it as it is", async () => {
      const draft = { ...createTestDraft(), id: NEW_DRAFT };

      expect(await copyDraftAssets(draft, createMemoryDraftStore())).toEqual(
        draft,
      );
    });
  });

  describe("given a local asset the store still has", () => {
    it("stores it again under the new draft and renames its setting", async () => {
      const store = createMemoryDraftStore();
      const file = new Blob(["png"]);
      const ref = await store.putAsset(DRAFT_ID, file);
      const draft = {
        ...createTestDraft(),
        id: NEW_DRAFT,
        assets: [asset(ref.id, ref.uri)],
        config: [{ key: "image.banner", value: ref.id }],
      };

      const copied = await copyDraftAssets(draft, store);
      const [next] = copied.assets;

      expect(next.id).not.toBe(ref.id);
      expect(next.uri).toBe(`local:${next.id}`);
      expect(copied.config).toEqual([{ key: "image.banner", value: next.id }]);
      expect(await store.getAsset(next.id)).toBe(file);
      expect(await store.getAsset(ref.id)).toBeDefined();
    });
  });

  describe("given an asset at an https address", () => {
    it("keeps it and its setting", async () => {
      const draft = {
        ...createTestDraft(),
        assets: [asset(REMOTE_ASSET, "https://example.com/a.png")],
        config: [{ key: "image.logo", value: REMOTE_ASSET }],
      };

      expect(await copyDraftAssets(draft, createMemoryDraftStore())).toEqual(
        draft,
      );
    });
  });

  describe("given a local asset whose image the store lacks", () => {
    it("drops the asset with its setting", async () => {
      const draft = {
        ...createTestDraft(),
        assets: [asset(MISSING_ASSET, `local:${MISSING_ASSET}`)],
        config: [
          { key: "image.banner", value: MISSING_ASSET },
          { key: "theme", value: "dark" },
        ],
      };

      const copied = await copyDraftAssets(draft, createMemoryDraftStore());

      expect(copied.assets).toEqual([]);
      expect(copied.config).toEqual([{ key: "theme", value: "dark" }]);
    });
  });
});
