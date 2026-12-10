import { describe, expect, it } from "vitest";

import { surveyTagsSchema } from "./surveyTags";

describe("surveyTagsSchema", () => {
  describe("given the answer of the API", () => {
    it("reads the quiz and its tags", () => {
      expect(
        surveyTagsSchema.parse({ surveyId: "s1", tags: ["history"] }),
      ).toEqual({ surveyId: "s1", tags: ["history"] });
    });
  });

  describe("given an answer without tags", () => {
    it("leaves them out", () => {
      expect(surveyTagsSchema.parse({})).toEqual({});
    });
  });

  describe("given tags that are not text", () => {
    it("fails", () => {
      expect(surveyTagsSchema.safeParse({ tags: [1] }).success).toBe(false);
    });
  });
});
