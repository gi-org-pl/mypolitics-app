import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { readDraftText } from "./readDraftText";

describe("readDraftText()", () => {
  describe("given text that is not JSON", () => {
    it("answers not-json", () => {
      expect(readDraftText("{")).toEqual({ ok: false, error: "not-json" });
    });
  });

  describe("given JSON that is not a draft", () => {
    it("answers not-a-draft", () => {
      expect(readDraftText('{"a":1}')).toEqual({
        ok: false,
        error: "not-a-draft",
      });
    });
  });

  describe("given a draft file saved by a newer app", () => {
    it("answers newer-version", () => {
      const text = JSON.stringify({ ...createTestDraft(), schemaVersion: 99 });

      expect(readDraftText(text)).toMatchObject({
        ok: false,
        error: "newer-version",
      });
    });
  });

  describe("given a draft", () => {
    it("answers the draft", () => {
      const draft = createTestDraft();

      expect(readDraftText(JSON.stringify(draft))).toEqual({
        ok: true,
        draft,
      });
    });
  });
});
