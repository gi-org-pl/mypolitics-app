import { describe, expect, it } from "vitest";

import { readSurveyId } from "./readSurveyId";

describe("readSurveyId()", () => {
  describe("given a reply that names its identifier", () => {
    it("reads it", () => {
      expect(
        readSurveyId({ id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b", title: "" }),
      ).toBe("4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b");
    });
  });

  describe("given a reply that names none", () => {
    it("reads nothing", () => {
      expect(readSurveyId({ title: "Quiz" })).toBeUndefined();
      expect(readSurveyId({ id: " " })).toBeUndefined();
      expect(readSurveyId({ id: 7 })).toBeUndefined();
      expect(readSurveyId(null)).toBeUndefined();
    });
  });
});
