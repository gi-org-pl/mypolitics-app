import { describe, expect, it } from "vitest";

import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
import { categoryResponseSchema } from "@/services/api/schemas/survey";
import { toSurveyCategory } from "@/services/api/utils/survey/toSurveyCategory";
import type { CategoryDraft } from "@/types/quiz-draft";

import { toCategoryRequest } from "./toCategoryRequest";

const category: CategoryDraft = {
  id: "00000000-0000-4000-8000-0000000000c1",
  position: 0,
  config: [
    { key: "importance", value: 2 },
    { key: "hidden", value: true },
  ],
  copies: [
    { key: "name", lang: "pl", value: "Gospodarka" },
    { key: "name", lang: "en", value: "Economy" },
  ],
};
const languages = { default: "pl", supported: ["pl", "en", "uk"] };
const FULL = { orientationTypes: true, editorKeys: true };

describe("toCategoryRequest()", () => {
  describe("given a hidden category with an importance", () => {
    describe("when the API has the editor's lists", () => {
      const request = toCategoryRequest(category, languages, FULL);

      it("sends the name as a plain text in every language and the hidden mark in the list", () => {
        expect(request).toEqual({
          id: category.id,
          name: { pl: "Gospodarka", en: "Economy", ua: "Gospodarka" },
          weight: 2,
          config: [{ key: "hidden", value: true }],
          copies: [],
        });
      });

      it("reads back as the same category", () => {
        expect(
          toSurveyCategory(
            categoryResponseSchema.parse({
              id: request.id,
              name: request.name.en,
              weight: request.weight,
              config: request.config,
              copies: [],
            }),
          ),
        ).toEqual({
          id: category.id,
          name: "Economy",
          weight: 2,
          isHidden: true,
        });
      });
    });

    describe("when the API has no lists", () => {
      it("sends the name and the weight only", () => {
        expect(
          toCategoryRequest(category, languages, NO_SURVEY_API_FEATURES),
        ).toEqual({
          id: category.id,
          name: { pl: "Gospodarka", en: "Economy", ua: "Gospodarka" },
          weight: 2,
        });
      });
    });
  });

  describe("given a category with no settings", () => {
    it("sends the default importance and an empty list", () => {
      expect(
        toCategoryRequest({ ...category, config: [] }, languages, FULL),
      ).toEqual(expect.objectContaining({ weight: 1, config: [], copies: [] }));
    });
  });
});
