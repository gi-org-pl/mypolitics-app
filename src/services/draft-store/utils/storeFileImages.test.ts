import { describe, expect, it, vi } from "vitest";

import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { storeFileImages } from "./storeFileImages";

const ASSET_ID = "00000000-0000-4000-8000-0000000000ab";
const STORED_ID = "00000000-0000-4000-8000-0000000000ac";
const IMAGE = new Blob(["png"], { type: "image/png" });

const read = {
  draft: {
    ...createTestDraft(),
    config: [{ key: "image.banner", value: ASSET_ID }],
    assets: [
      { id: ASSET_ID, mime: "image/png", width: 12, height: 6, uri: "local:a" },
    ],
  },
  images: new Map([[ASSET_ID, IMAGE]]),
};

describe("storeFileImages()", () => {
  describe("given a file with an image", () => {
    it("stores it for the draft and names it by its new id", async () => {
      const putAsset = vi
        .fn()
        .mockResolvedValue({ id: STORED_ID, uri: `local:${STORED_ID}` });
      const draft = await storeFileImages(read, { putAsset }, DRAFT_ID);

      expect(putAsset.mock.calls).toEqual([[DRAFT_ID, IMAGE]]);
      expect(draft.config).toEqual([{ key: "image.banner", value: STORED_ID }]);
      expect(draft.assets).toMatchObject([
        { id: STORED_ID, uri: `local:${STORED_ID}` },
      ]);
    });
  });

  describe("when the store does not take the image", () => {
    it("fails", async () => {
      const putAsset = vi.fn().mockRejectedValue(new Error("full"));

      await expect(
        storeFileImages(read, { putAsset }, DRAFT_ID),
      ).rejects.toThrow("full");
    });
  });
});
