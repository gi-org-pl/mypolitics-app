import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toDraftFingerprint } from "./toDraftFingerprint";

describe("toDraftFingerprint()", () => {
  describe("given two drafts with the same content", () => {
    it("gives the same text, whatever their revision, status and key order", () => {
      const draft = createTestDraft();
      const stored = Object.fromEntries(
        Object.entries({
          ...draft,
          revision: 7,
          status: "in_review" as const,
        }).reverse(),
      ) as typeof draft;

      expect(toDraftFingerprint(stored)).toBe(toDraftFingerprint(draft));
    });
  });

  describe("given two drafts that differ in one text", () => {
    it("gives different texts", () => {
      const draft = createTestDraft();
      const renamed = {
        ...draft,
        copies: [{ key: "title", lang: "pl", value: "A" }],
      };

      expect(toDraftFingerprint(renamed)).not.toBe(toDraftFingerprint(draft));
    });
  });
});
