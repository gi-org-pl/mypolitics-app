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
      });
    });
  });

  describe("given a blank description and no visibility", () => {
    it("reads neither", () => {
      expect(adminSurveyDetailsSchema.parse({ description: " " })).toEqual({
        description: undefined,
      });
    });
  });

  describe("given values of the wrong type", () => {
    it("drops them instead of failing", () => {
      expect(
        adminSurveyDetailsSchema.parse({ description: 3, isPublic: "yes" }),
      ).toEqual({ description: undefined, isPublic: undefined });
    });
  });
});
