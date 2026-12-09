import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeQuizImage } from "./removeQuizImage";

const ASSET_ID = "00000000-0000-4000-8000-000000000a01";
const ASSET = {
  id: ASSET_ID,
  mime: "image/png",
  width: 512,
  height: 512,
  uri: `local:${ASSET_ID}`,
};

describe("removeQuizImage()", () => {
  describe("given the quiz's logo", () => {
    it("removes the key and the asset", () => {
      const draft = removeQuizImage(
        {
          ...createTestDraft(),
          assets: [ASSET],
          config: [{ key: "image.logo", value: ASSET_ID }],
        },
        "image.logo",
      );

      expect(draft.config).toEqual([]);
      expect(draft.assets).toEqual([]);
    });
  });

  describe("given an asset that is also the banner", () => {
    it("keeps the asset", () => {
      const draft = removeQuizImage(
        {
          ...createTestDraft(),
          assets: [ASSET],
          config: [
            { key: "image.logo", value: ASSET_ID },
            { key: "image.banner", value: ASSET_ID },
          ],
        },
        "image.logo",
      );

      expect(draft.config).toEqual([{ key: "image.banner", value: ASSET_ID }]);
      expect(draft.assets).toEqual([ASSET]);
    });
  });
});
