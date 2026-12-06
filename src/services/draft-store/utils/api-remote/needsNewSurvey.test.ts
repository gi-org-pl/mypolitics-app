import { describe, expect, it } from "vitest";

import type { SurveyPayload } from "@/types/survey-publish";

import { needsNewSurvey } from "./needsNewSurvey";

const PAYLOAD: SurveyPayload = {
  fields: {
    title: { pl: "T" },
    description: { pl: "D" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 3,
    supportedLanguages: ["pl"],
    defaultLanguage: "pl",
  },
  categories: [{ id: "c1", name: { pl: "K" }, weight: 1 }],
  orientations: [
    {
      id: "o1",
      type: "IDEOLOGY",
      generalName: { pl: "O" },
      description: { pl: "" },
      color: "#112233",
      linkedOrientations: [],
    },
  ],
  questions: [],
  axes: [],
  sections: [],
};

describe("needsNewSurvey()", () => {
  describe("given a payload that differs only in questions and texts", () => {
    it("keeps the copy", () => {
      const next: SurveyPayload = {
        ...PAYLOAD,
        fields: { ...PAYLOAD.fields, title: { pl: "Inny" } },
        questions: [{ draftId: "q", request: {} as never }],
      };

      expect(needsNewSurvey(PAYLOAD, next)).toBe(false);
    });
  });

  describe("given changed categories", () => {
    it("needs a new survey", () => {
      expect(needsNewSurvey(PAYLOAD, { ...PAYLOAD, categories: [] })).toBe(
        true,
      );
    });
  });

  describe("given changed orientations", () => {
    it("needs a new survey", () => {
      expect(
        needsNewSurvey(PAYLOAD, {
          ...PAYLOAD,
          orientations: [{ ...PAYLOAD.orientations[0], color: "#000000" }],
        }),
      ).toBe(true);
    });
  });

  describe("given changed supported languages", () => {
    it("needs a new survey", () => {
      expect(
        needsNewSurvey(PAYLOAD, {
          ...PAYLOAD,
          fields: { ...PAYLOAD.fields, supportedLanguages: ["pl", "en"] },
        }),
      ).toBe(true);
    });
  });

  describe("given a changed default language", () => {
    it("needs a new survey", () => {
      expect(
        needsNewSurvey(PAYLOAD, {
          ...PAYLOAD,
          fields: { ...PAYLOAD.fields, defaultLanguage: "en" },
        }),
      ).toBe(true);
    });
  });
});
