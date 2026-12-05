import { describe, expect, it } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { exportDraft } from "./exportDraft";

const ASSET_ID = "00000000-0000-4000-8000-0000000000ab";

describe("exportDraft()", () => {
  describe("given a draft without images", () => {
    it("writes the document as JSON, named after its title", async () => {
      const draft = createTestDraft();
      const { fileName, content } = await exportDraft(
        draft,
        createMemoryDraftStore(),
      );

      expect(fileName).toBe("jakie-miasto-chcesz.json");
      expect(JSON.parse(content)).toEqual(draft);
    });
  });

  describe("given a draft without a title", () => {
    it("names the file quiz.json", async () => {
      const draft = { ...createTestDraft(), copies: [] };

      expect(
        (await exportDraft(draft, createMemoryDraftStore())).fileName,
      ).toBe("quiz.json");
    });
  });

  describe("given a title of symbols only", () => {
    it("names the file quiz.json", async () => {
      const draft = {
        ...createTestDraft(),
        copies: [{ key: "title", lang: "pl", value: "?!" }],
      };

      expect(
        (await exportDraft(draft, createMemoryDraftStore())).fileName,
      ).toBe("quiz.json");
    });
  });

  describe("given a local image and an image at an address", () => {
    it("embeds the local one as a data URI and leaves the other", async () => {
      const store = createMemoryDraftStore();
      const ref = await store.putAsset(
        DRAFT_ID,
        new Blob(["abc"], { type: "image/png" }),
      );
      const draft = createTestDraft();

      draft.assets = [
        {
          id: ASSET_ID,
          mime: "image/png",
          width: 512,
          height: 512,
          uri: ref.uri,
        },
        {
          id: `${ASSET_ID.slice(0, -1)}c`,
          mime: "image/png",
          width: 512,
          height: 512,
          uri: "https://example.org/logo.png",
        },
      ];

      const file = JSON.parse((await exportDraft(draft, store)).content);

      expect(file.embeddedAssets).toEqual({
        [ASSET_ID]: "data:image/png;base64,YWJj",
      });
      expect(file.assets).toEqual(draft.assets);
    });
  });

  describe("given a local image the store no longer has", () => {
    it("exports the draft without it embedded", async () => {
      const draft = createTestDraft();

      draft.assets = [
        {
          id: ASSET_ID,
          mime: "image/png",
          width: 1,
          height: 1,
          uri: "local:gone",
        },
      ];

      expect(
        JSON.parse((await exportDraft(draft, createMemoryDraftStore())).content)
          .embeddedAssets,
      ).toBeUndefined();
    });
  });
});
