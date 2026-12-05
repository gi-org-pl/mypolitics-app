import { describe, expect, it } from "vitest";

import type { QuizDraftNotice } from "@/types/quiz-draft";

import { renumberByPosition } from "./renumberByPosition";

describe("renumberByPosition()", () => {
  describe("given items already numbered 0, 1, 2", () => {
    it("returns them as they are, with no notice", () => {
      const notices: QuizDraftNotice[] = [];
      const items = [{ position: 0 }, { position: 1 }];

      expect(renumberByPosition(items, "list", notices)).toEqual(items);
      expect(notices).toEqual([]);
    });
  });

  describe("given items out of order, with gaps or ties", () => {
    it("sorts them, keeps ties in their order and numbers them from 0", () => {
      const notices: QuizDraftNotice[] = [];
      const items = [
        { id: "c", position: 7 },
        { id: "a", position: 2 },
        { id: "b", position: 2 },
      ];

      expect(renumberByPosition(items, "list", notices)).toEqual([
        { id: "a", position: 0 },
        { id: "b", position: 1 },
        { id: "c", position: 2 },
      ]);
      expect(notices).toEqual([{ code: "positions-renumbered", path: "list" }]);
    });
  });
});
