import { describe, expect, it } from "vitest";

import {
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toPreviewSurvey } from "./toPreviewSurvey";

describe("toPreviewSurvey()", () => {
  describe("given a draft", () => {
    it("is the app's quiz in the default language", () => {
      const survey = toPreviewSurvey(createTestDraft());

      expect(survey.name).toBe("Jakie miasto chcesz?");
      expect(survey.questions.map(({ id }) => id)).toEqual([QUESTION_ID]);
      expect(survey.questions[0].text).toBe("Centrum bez samochodów?");
    });

    it("leaves out a question that has no text", () => {
      const draft = createTestDraft();

      draft.questions[0].copies = [];

      expect(toPreviewSurvey(draft).questions).toEqual([]);
    });

    it("leaves out a question whose text is only blanks", () => {
      const draft = createTestDraft();

      draft.questions[0].copies = [{ key: "text", lang: "pl", value: "   " }];

      expect(toPreviewSurvey(draft).questions).toEqual([]);
    });

    it("keeps the rest of the quiz", () => {
      const draft = createTestDraft();

      draft.questions[0].copies = [];

      const survey = toPreviewSurvey(draft);

      expect(survey.id).toBe(draft.id);
      expect(survey.orientations).toHaveLength(2);
      expect(survey.categories).toHaveLength(1);
    });
  });
});
