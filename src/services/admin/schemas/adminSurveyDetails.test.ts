import { describe, expect, it } from "vitest";

import { adminSurveyDetailsSchema } from "./adminSurveyDetails";

describe("adminSurveyDetailsSchema", () => {
  describe("given a description and the visibility", () => {
    it("reads both, the description trimmed", () => {
      expect(
        adminSurveyDetailsSchema.parse({
          description: "  Pięć pytań o wodę w mieście. ",
          isPublic: false,
        }),
      ).toEqual({
        description: "Pięć pytań o wodę w mieście.",
        isPublic: false,
        slugs: [],
      });
    });
  });

  describe("given a blank description and no visibility", () => {
    it("reads neither", () => {
      expect(adminSurveyDetailsSchema.parse({ description: " " })).toEqual({
        description: undefined,
        slugs: [],
      });
    });
  });

  describe("given values of the wrong type", () => {
    it("drops them instead of failing", () => {
      expect(
        adminSurveyDetailsSchema.parse({
          description: 3,
          isPublic: "yes",
          slugs: "woda",
        }),
      ).toEqual({ description: undefined, isPublic: undefined, slugs: [] });
    });
  });

  describe("given the slugs of the quiz", () => {
    it("keeps them in their order, without entries that are not text", () => {
      expect(
        adminSurveyDetailsSchema.parse({ slugs: ["woda", 7, "deszczowka"] })
          .slugs,
      ).toEqual(["woda", "deszczowka"]);
    });
  });
});
