import { describe, expect, it } from "vitest";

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

describe("toCategoryRequest()", () => {
  describe("given a hidden category with an importance", () => {
    const request = toCategoryRequest(category, languages);

    it("sends the name in every language and the hidden mark", () => {
      expect(request).toEqual({
        id: category.id,
        name: { pl: "Gospodarka", en: "Economy", ua: "Gospodarka" },
        weight: 2,
        isHidden: true,
      });
    });

    it("reads back as the same category", () => {
      expect(
        toSurveyCategory(
          categoryResponseSchema.parse({
            id: request.id,
            name: request.name.en,
            weight: request.weight,
            isHidden: request.isHidden,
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

  describe("given a category with no settings", () => {
    it("sends the default importance and no hidden mark", () => {
      expect(
        toCategoryRequest({ ...category, config: [] }, languages),
      ).toMatchObject({
        name: { pl: "Gospodarka" },
        weight: 1,
        isHidden: false,
      });
    });
  });

  describe("given a category not named yet", () => {
    it("sends the empty text the app reads as none", () => {
      const request = toCategoryRequest(
        { ...category, copies: [{ key: "name", lang: "pl", value: "" }] },
        languages,
      );

      expect(request.name).toEqual({ pl: "{}", en: "{}", ua: "{}" });
      expect(
        toSurveyCategory(
          categoryResponseSchema.parse({
            id: request.id,
            name: request.name.pl,
          }),
        ).name,
      ).toBeUndefined();
    });
  });

  describe("given an importance that is not a number", () => {
    it("sends the default importance", () => {
      expect(
        toCategoryRequest(
          { ...category, config: [{ key: "importance", value: "2" }] },
          languages,
        ).weight,
      ).toBe(1);
    });
  });
});
