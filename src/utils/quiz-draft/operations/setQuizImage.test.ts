import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { setQuizImage } from "./setQuizImage";

const FIRST = "00000000-0000-4000-8000-000000000a01";
const SECOND = "00000000-0000-4000-8000-000000000a02";

const createAsset = (id: string) => ({
  id,
  mime: "image/png",
  width: 512,
  height: 512,
  uri: `local:${id}`,
});

describe("setQuizImage()", () => {
  describe("given a quiz with no logo", () => {
    it("adds the asset and points the key at it", () => {
      const draft = setQuizImage(
        createTestDraft(),
        "image.logo",
        createAsset(FIRST),
      );

      expect(draft.assets).toEqual([createAsset(FIRST)]);
      expect(draft.config).toEqual([{ key: "image.logo", value: FIRST }]);
    });
  });

  describe("given a logo chosen before", () => {
    it("replaces it and drops the old asset", () => {
      const first = setQuizImage(
        createTestDraft(),
        "image.logo",
        createAsset(FIRST),
      );
      const draft = setQuizImage(first, "image.logo", createAsset(SECOND));

      expect(draft.assets).toEqual([createAsset(SECOND)]);
      expect(draft.config).toEqual([{ key: "image.logo", value: SECOND }]);
    });
  });

  describe("given a banner chosen before", () => {
    it("keeps the banner's asset beside the new logo", () => {
      const banner = setQuizImage(
        createTestDraft(),
        "image.banner",
        createAsset(FIRST),
      );

      expect(
        setQuizImage(banner, "image.logo", createAsset(SECOND)).assets,
      ).toEqual([createAsset(FIRST), createAsset(SECOND)]);
    });
  });

  describe("given a key the quiz table does not list", () => {
    it("points nothing at the asset", () => {
      expect(
        setQuizImage(createTestDraft(), "image.cover", createAsset(FIRST))
          .config,
      ).toEqual([]);
    });
  });
});
