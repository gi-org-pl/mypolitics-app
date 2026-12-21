import { describe, expect, it } from "vitest";

import { axisResponseSchema } from "@/services/api/schemas/survey";
import { toSurveyAxis } from "@/services/api/utils/survey/toSurveyAxis";
import type { AxisDraft, CategoryDraft } from "@/types/quiz-draft";

import { toAxisRequest } from "./toAxisRequest";

const languages = { default: "pl", supported: ["pl", "en"] };
const CATEGORY_ID = "00000000-0000-4000-8000-0000000000c1";
const categories: CategoryDraft[] = [
  {
    id: CATEGORY_ID,
    position: 0,
    config: [],
    copies: [
      { key: "name", lang: "pl", value: "Gospodarka" },
      { key: "name", lang: "en", value: "Economy" },
    ],
  },
];

const axis = (overrides: Partial<AxisDraft> = {}): AxisDraft => ({
  id: "00000000-0000-4000-8000-0000000000f1",
  kind: "compass_x",
  position: 0,
  categoryId: CATEGORY_ID,
  sides: { start: ["a"], end: ["b", "c"] },
  config: [{ key: "groupLead", value: true }],
  copies: [
    { key: "name", lang: "pl", value: "Państwo" },
    { key: "name", lang: "en", value: "State" },
    { key: "description", lang: "pl", value: "Opis" },
  ],
  ...overrides,
});

describe("toAxisRequest()", () => {
  describe("given an axis in a category that leads its group", () => {
    const request = toAxisRequest(axis(), categories, languages);

    it("sends the name in every language, the category by id and the lead mark", () => {
      expect(request).toEqual({
        id: axis().id,
        name: { pl: "Państwo", en: "State" },
        description: "Opis",
        type: "compass_x_axis",
        categoryId: CATEGORY_ID,
        isMain: true,
        positiveOrientations: ["b", "c"],
        negativeOrientations: ["a"],
      });
    });

    it("reads back as the same axis", () => {
      expect(
        toSurveyAxis(
          axisResponseSchema.parse({ ...request, name: request.name.en }),
          {
            orientationIds: new Set(["a", "b", "c"]),
            categoryIds: new Set([CATEGORY_ID]),
          },
        ),
      ).toEqual({
        id: axis().id,
        name: "State",
        type: "compass_x_axis",
        description: "Opis",
        positiveOrientationIds: ["b", "c"],
        negativeOrientationIds: ["a"],
        categoryId: CATEGORY_ID,
        isMain: true,
      });
    });
  });

  describe("given an axis without a description, category or lead mark", () => {
    it("sends its name as the description, no category and no lead mark", () => {
      const request = toAxisRequest(
        axis({
          kind: "regular",
          config: [],
          categoryId: null,
          copies: [{ key: "name", lang: "pl", value: "Państwo" }],
        }),
        categories,
        languages,
      );

      expect(request).toMatchObject({
        name: { pl: "Państwo", en: "Państwo" },
        description: "Państwo",
        type: "axis",
        isMain: false,
      });
      expect(request).not.toHaveProperty("categoryId");
    });
  });

  describe("given a quiz whose categories are not sent", () => {
    it("names no category", () => {
      expect(toAxisRequest(axis(), [], languages)).not.toHaveProperty(
        "categoryId",
      );
    });
  });

  describe("given an axis without texts, of a kind the API does not know", () => {
    it("sends the empty text the app reads as none, and a plain axis", () => {
      const request = toAxisRequest(
        axis({ kind: "spiral", copies: [], config: [], categoryId: null }),
        categories,
        languages,
      );

      expect(request).toMatchObject({
        name: { pl: "{}", en: "{}" },
        description: "{}",
        type: "axis",
      });
      expect(
        toSurveyAxis(
          axisResponseSchema.parse({
            ...request,
            name: request.name.pl,
          }),
          { orientationIds: new Set(), categoryIds: new Set() },
        ),
      ).toMatchObject({ name: undefined, description: undefined });
    });
  });
});
