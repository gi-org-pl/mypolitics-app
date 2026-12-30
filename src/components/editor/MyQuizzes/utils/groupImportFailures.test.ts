import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { groupImportFailures } from "./groupImportFailures";

describe("groupImportFailures()", () => {
  describe("when every file became a draft", () => {
    it("returns nothing", () => {
      expect(
        groupImportFailures([
          {
            fileName: "a.json",
            result: { ok: true, draft: createTestDraft() },
          },
        ]),
      ).toEqual([]);
    });
  });

  describe("when files failed for different reasons", () => {
    it("groups their names by reason", () => {
      expect(
        groupImportFailures([
          { fileName: "a.json", result: { ok: false, error: "not-json" } },
          { fileName: "b.json", result: { ok: false, error: "storage" } },
          {
            fileName: "c.json",
            result: { ok: true, draft: createTestDraft() },
          },
          { fileName: "d.json", result: { ok: false, error: "not-a-draft" } },
        ]),
      ).toEqual([
        { problem: "not-a-quiz", fileNames: ["a.json", "d.json"] },
        { problem: "storage", fileNames: ["b.json"] },
      ]);
    });
  });
});
