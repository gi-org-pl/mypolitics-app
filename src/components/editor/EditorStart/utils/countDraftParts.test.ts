import { describe, expect, it } from "vitest";

import {
  createEmptyQuiz,
  createSampleQuiz,
} from "@/utils/quiz-draft/sampleQuiz";

import { countDraftParts } from "./countDraftParts";

describe("countDraftParts()", () => {
  describe("given a quiz with parts", () => {
    it("counts each list and names the default language", () => {
      const draft = createSampleQuiz();
      const counts = countDraftParts(draft);

      expect(counts).toEqual({
        questions: draft.questions.length,
        categories: draft.categories.length,
        orientations: draft.orientations.length,
        axes: draft.axes.length,
        resultModules: draft.resultModules.length,
        language: "pl",
      });
      expect(counts.questions).toBeGreaterThan(0);
    });
  });

  describe("given an empty quiz", () => {
    it("counts zero of everything", () => {
      expect(countDraftParts(createEmptyQuiz())).toEqual({
        questions: 0,
        categories: 0,
        orientations: 0,
        axes: 0,
        resultModules: 0,
        language: "pl",
      });
    });
  });
});
