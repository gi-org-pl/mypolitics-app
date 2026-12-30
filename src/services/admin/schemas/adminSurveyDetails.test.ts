import { describe, expect, it } from "vitest";

import { adminSurveyDetailsSchema } from "./adminSurveyDetails";

describe("adminSurveyDetailsSchema", () => {
  describe("given the visibility", () => {
    it("reads it", () => {
      expect(adminSurveyDetailsSchema.parse({ isPublic: false })).toEqual({
        isPublic: false,
        slugs: [],
      });
    });
  });

  describe("given values of the wrong type", () => {
    it("drops them instead of failing", () => {
      expect(
        adminSurveyDetailsSchema.parse({ isPublic: "yes", slugs: "woda" }),
      ).toEqual({ isPublic: undefined, slugs: [] });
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
