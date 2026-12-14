import { describe, expect, it } from "vitest";

import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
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
const FULL = { orientationTypes: true, editorKeys: true };
const BASE = NO_SURVEY_API_FEATURES;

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
    describe("when the API has the editor's lists", () => {
      const request = toAxisRequest(axis(), categories, "pl", FULL);

      it("sends plain texts in the default language, the category by id, and the texts in every language and the lead mark in the lists", () => {
        expect(request).toEqual({
          id: axis().id,
          name: "Państwo",
          description: "Opis",
          type: "compass_x_axis",
          positiveOrientations: ["b", "c"],
          negativeOrientations: ["a"],
          categoryId: CATEGORY_ID,
          config: [{ key: "groupLead", value: true }],
          copies: [
            { key: "name", value: { pl: "Państwo", en: "State" } },
            { key: "description", value: { pl: "Opis" } },
          ],
        });
      });

      it("reads back as the same axis, in the language asked for", () => {
        expect(
          toSurveyAxis(
            axisResponseSchema.parse({
              ...request,
              copies: request.copies?.map(({ key, value }) => ({
                key,
                value: value.en ?? value.pl,
              })),
            }),
            {
              orientationIds: new Set(["a", "b", "c"]),
              categories: [
                {
                  id: CATEGORY_ID,
                  name: "Economy",
                  weight: 1,
                  isHidden: false,
                },
              ],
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
          categoryName: "Economy",
          isMain: true,
        });
      });
    });

    describe("when the API has no lists", () => {
      it("sends plain texts in the default language only, without the category or the lead mark", () => {
        expect(toAxisRequest(axis(), categories, "pl", BASE)).toEqual({
          id: axis().id,
          name: "Państwo",
          description: "Opis",
          type: "compass_x_axis",
          positiveOrientations: ["b", "c"],
          negativeOrientations: ["a"],
        });
      });
    });
  });

  describe("given an axis without a description, category or lead mark", () => {
    it("sends its name as the description", () => {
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
          FULL,
        ),
      ).toEqual(
        expect.objectContaining({
          name: "Państwo",
          description: "Państwo",
          type: "axis",
          config: [],
        }),
      );
    });
  });

  describe("given a quiz whose categories are not sent", () => {
    it("names no category", () => {
      expect(toAxisRequest(axis(), [], "pl", FULL)).not.toHaveProperty(
        "categoryId",
      );
    });
  });

  describe("given an axis without texts, of a kind the API does not know", () => {
    it("sends a plain axis with empty texts", () => {
      expect(
        toAxisRequest(
          axis({ kind: "spiral", copies: [], config: [], categoryId: null }),
          categories,
          "pl",
          BASE,
        ),
      ).toMatchObject({ name: "", description: "", type: "axis" });
    });
  });
});
