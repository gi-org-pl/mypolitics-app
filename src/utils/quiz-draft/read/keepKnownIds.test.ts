import { describe, expect, it } from "vitest";

import type { QuizDraftNotice } from "@/types/quiz-draft";

import { keepKnownIds } from "./keepKnownIds";

describe("keepKnownIds()", () => {
  describe("given known and unknown identifiers", () => {
    it("keeps the known ones and reports each unknown one at its index", () => {
      const notices: QuizDraftNotice[] = [];

      expect(
        keepKnownIds(["a", "x", "b"], new Set(["a", "b"]), "ids", notices),
      ).toEqual(["a", "b"]);
      expect(notices).toEqual([{ code: "reference-dropped", path: "ids.1" }]);
    });
  });
});
