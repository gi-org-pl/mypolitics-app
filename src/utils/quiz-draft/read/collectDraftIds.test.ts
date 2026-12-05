import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  DRAFT_ID,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { collectDraftIds } from "./collectDraftIds";

describe("collectDraftIds()", () => {
  describe("given a draft", () => {
    it("returns every identifier it holds, in document order", () => {
      expect(collectDraftIds(createTestDraft())).toEqual([
        DRAFT_ID,
        ORIENTATION_A,
        ORIENTATION_B,
        CATEGORY_ID,
        AXIS_ID,
        MODULE_ID,
        QUESTION_ID,
        ANSWER_SCALE,
        ANSWER_CUSTOM,
      ]);
    });
  });

  describe("given a draft with an asset", () => {
    it("includes the asset", () => {
      const draft = createTestDraft();
      const assetId = "00000000-0000-4000-8000-0000000000aa";

      draft.assets.push({
        id: assetId,
        mime: "image/png",
        width: 512,
        height: 512,
        uri: "local:logo",
      });

      expect(collectDraftIds(draft)).toContain(assetId);
    });
  });
});
