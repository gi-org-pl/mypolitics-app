import { describe, expect, it } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { DRAFT_ID } from "@/utils/quiz-draft/quizDraft.fixtures";

import { createBlankDraft } from "./createBlankDraft";

describe("createBlankDraft()", () => {
  describe("given an id and a title", () => {
    it("makes an empty draft at revision 0 with only the title", () => {
      const draft = createBlankDraft(DRAFT_ID, "Moje miasto");

      expect(draft).toMatchObject({
        id: DRAFT_ID,
        revision: 0,
        status: "draft",
        languages: { default: DEFAULT_LANGUAGE, supported: [DEFAULT_LANGUAGE] },
        copies: [
          { key: "title", lang: DEFAULT_LANGUAGE, value: "Moje miasto" },
        ],
      });
      expect(draft.questions).toEqual([]);
      expect(draft.orientations).toEqual([]);
      expect(draft.categories).toEqual([]);
      expect(draft.axes).toEqual([]);
      expect(draft.resultModules).toEqual([]);
      expect(draft.assets).toEqual([]);
      expect(draft.config).toEqual([]);
    });
  });

  describe("given a blank title", () => {
    it("has no copies", () => {
      expect(createBlankDraft(DRAFT_ID, "  ").copies).toEqual([]);
    });
  });
});
