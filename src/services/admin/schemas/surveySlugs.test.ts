import { describe, expect, it } from "vitest";

import { surveySlugsRefusalSchema, surveySlugsSchema } from "./surveySlugs";

describe("surveySlugsSchema", () => {
  describe("given the slugs the API keeps", () => {
    it("reads them", () => {
      expect(
        surveySlugsSchema.parse({ surveyId: "s1", slugs: ["woda"] }),
      ).toEqual({ surveyId: "s1", slugs: ["woda"] });
    });
  });

  describe("given slugs that are not a list of texts", () => {
    it("fails", () => {
      expect(surveySlugsSchema.safeParse({ slugs: "woda" }).success).toBe(
        false,
      );
    });
  });
});

describe("surveySlugsRefusalSchema", () => {
  describe("given a refusal that names slugs", () => {
    it("reads them", () => {
      expect(
        surveySlugsRefusalSchema.parse({
          statusCode: 409,
          message: "Another survey already has these slugs.",
          context: { slugs: ["woda"] },
        }).context?.slugs,
      ).toEqual(["woda"]);
    });
  });

  describe("given a refusal that names none, or names them oddly", () => {
    it("names none", () => {
      expect(surveySlugsRefusalSchema.parse({}).context).toBeUndefined();
      expect(
        surveySlugsRefusalSchema.parse({ context: { slugs: "woda" } }).context
          ?.slugs,
      ).toEqual([]);
      expect(
        surveySlugsRefusalSchema.parse({ context: "woda" }).context,
      ).toBeUndefined();
    });
  });
});
