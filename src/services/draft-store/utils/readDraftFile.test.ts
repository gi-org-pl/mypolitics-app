import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { readDraftFile } from "./readDraftFile";

const ASSET_ID = "00000000-0000-4000-8000-0000000000ab";

describe("readDraftFile()", () => {
  describe("given text that is not JSON", () => {
    it("refuses it as not-json", () => {
      expect(readDraftFile("{")).toEqual({ ok: false, error: "not-json" });
    });
  });

  describe("given JSON that is not a draft", () => {
    it("refuses it as not-a-draft", () => {
      expect(readDraftFile('{"a":1}')).toEqual({
        ok: false,
        error: "not-a-draft",
      });
    });
  });

  describe("given a file saved by a newer app", () => {
    it("refuses it with its version", () => {
      expect(
        readDraftFile(
          JSON.stringify({ ...createTestDraft(), schemaVersion: 9 }),
        ),
      ).toEqual({ ok: false, error: "newer-version", version: 9 });
    });
  });

  describe("given a draft file with images", () => {
    it("reads the draft and the images that are data URIs", () => {
      const read = readDraftFile(
        JSON.stringify({
          ...createTestDraft(),
          embeddedAssets: {
            [ASSET_ID]: "data:image/png;base64,cG5n",
            broken: "not a data uri",
            number: 42,
          },
        }),
      );

      if (!read.ok) throw new Error(read.error);

      expect(read.draft).toEqual(createTestDraft());
      expect([...read.images].map(([id, { size }]) => [id, size])).toEqual([
        [ASSET_ID, 3],
      ]);
    });
  });
});
