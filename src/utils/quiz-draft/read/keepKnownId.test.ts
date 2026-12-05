import { describe, expect, it } from "vitest";

import type { QuizDraftNotice } from "@/types/quiz-draft";

import { keepKnownId } from "./keepKnownId";

describe("keepKnownId()", () => {
  describe("given a known identifier or none", () => {
    it("keeps it, with no notice", () => {
      const notices: QuizDraftNotice[] = [];

      expect(keepKnownId("a", new Set(["a"]), "id", notices)).toBe("a");
      expect(keepKnownId(null, new Set(), "id", notices)).toBeNull();
      expect(notices).toEqual([]);
    });
  });

  describe("given an unknown identifier", () => {
    it("returns null and reports it", () => {
      const notices: QuizDraftNotice[] = [];

      expect(keepKnownId("x", new Set(["a"]), "id", notices)).toBeNull();
      expect(notices).toEqual([{ code: "reference-dropped", path: "id" }]);
    });
  });
});
