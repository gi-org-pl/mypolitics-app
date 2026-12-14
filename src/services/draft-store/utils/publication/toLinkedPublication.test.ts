import { describe, expect, it } from "vitest";
import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";

import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toLinkedPublication } from "./toLinkedPublication";

describe("toLinkedPublication()", () => {
  describe("given a draft read from a survey of the account", () => {
    it("links it to the survey, with the API's ids and what it would send", () => {
      const draft = createTestDraft();
      const built = toSurveyPayload(draft, NO_SURVEY_API_FEATURES);
      const link = toLinkedPublication(draft, "s1");

      expect(link).toMatchObject({
        draftId: draft.id,
        surveyId: "s1",
        status: "draft",
        orphanedSurveyIds: [],
      });
      expect(link?.sent).toEqual(built.ok ? built.payload : undefined);
      for (const { id } of [
        ...draft.categories,
        ...draft.orientations,
        ...draft.axes,
      ])
        expect(link?.ids[id]).toBe(id);
      for (const { id } of draft.questions)
        expect(link?.questionIds[id]).toBe(id);
      for (const { id } of draft.resultModules)
        expect(link?.sectionIds[id]).toBe(id);
    });
  });

  describe("given a draft in a language the API does not have", () => {
    it("has no link", () => {
      const draft = createTestDraft();

      expect(
        toLinkedPublication(
          { ...draft, languages: { default: "de", supported: ["de"] } },
          "s1",
        ),
      ).toBeUndefined();
    });
  });
});
