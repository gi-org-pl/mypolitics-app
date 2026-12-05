import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { removeConfigValue } from "./removeConfigValue";

describe("removeConfigValue()", () => {
  describe("given a stored setting", () => {
    it("removes it", () => {
      const draft = removeConfigValue(
        createTestDraft(),
        { entity: "orientation", id: ORIENTATION_A },
        "color",
      );

      expect(draft.orientations[0].config).toEqual([]);
    });
  });
});
