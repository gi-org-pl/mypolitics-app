import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  CATEGORY_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toCategoryOptions } from "./toCategoryOptions";

const SECOND = "00000000-0000-4000-8000-0000000000c2";

describe("toCategoryOptions()", () => {
  describe("given categories", () => {
    it("lists them by position with their names, an unnamed one empty", () => {
      const draft: QuizDraft = {
        ...createTestDraft(),
        categories: [
          { id: SECOND, position: 1, config: [], copies: [] },
          ...createTestDraft().categories,
        ],
      };

      expect(toCategoryOptions(draft)).toEqual([
        { id: CATEGORY_ID, name: "Transport" },
        { id: SECOND, name: "" },
      ]);
    });
  });
});
