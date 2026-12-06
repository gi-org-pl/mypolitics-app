import { describe, expect, it } from "vitest";

import { axisResponseSchema } from "@/services/api/schemas/survey";
import { toSurveyAxis } from "@/services/api/utils/survey/toSurveyAxis";
import type { AxisDraft, CategoryDraft } from "@/types/quiz-draft";

import { toAxisRequest } from "./toAxisRequest";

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
    const request = toAxisRequest(axis(), categories, "pl");

    it("packs the category's name and the lead mark with the name, in the default language", () => {
      expect(request).toEqual({
        id: axis().id,
        name: JSON.stringify({
          name: "Państwo",
          category: "Gospodarka",
          isMain: true,
        }),
        description: "Opis",
        type: "compass_x_axis",
        positiveOrientations: ["b", "c"],
        negativeOrientations: ["a"],
      });
    });

    it("reads back as the same axis", () => {
      expect(
        toSurveyAxis(axisResponseSchema.parse(request), {
          orientationIds: new Set(["a", "b", "c"]),
        }),
      ).toEqual({
        id: axis().id,
        name: "Państwo",
        type: "compass_x_axis",
        description: "Opis",
        positiveOrientationIds: ["b", "c"],
        negativeOrientationIds: ["a"],
        categoryName: "Gospodarka",
        isMain: true,
      });
    });
  });

  describe("given an axis without a description, category or lead mark", () => {
    it("sends its name as the description and packs the name alone", () => {
      expect(
        toAxisRequest(
          axis({
            kind: "regular",
            config: [],
            categoryId: null,
            copies: [{ key: "name", lang: "pl", value: "Państwo" }],
          }),
          categories,
          "pl",
        ),
      ).toMatchObject({
        name: JSON.stringify({ name: "Państwo" }),
        description: "Państwo",
        type: "axis",
      });
    });
  });

  describe("given a quiz whose categories are not sent", () => {
    it("names no category", () => {
      expect(JSON.parse(toAxisRequest(axis(), [], "pl").name)).toEqual({
        name: "Państwo",
        isMain: true,
      });
    });
  });

  describe("given a category without a name", () => {
    it("names no category", () => {
      expect(
        JSON.parse(
          toAxisRequest(axis(), [{ ...categories[0], copies: [] }], "pl").name,
        ),
      ).not.toHaveProperty("category");
    });
  });

  describe("given an axis without texts, of a kind the API does not know", () => {
    it("packs nothing and sends a plain axis", () => {
      expect(
        toAxisRequest(
          axis({ kind: "spiral", copies: [], config: [], categoryId: null }),
          categories,
          "pl",
        ),
      ).toMatchObject({ name: "{}", description: "", type: "axis" });
    });
  });
});
