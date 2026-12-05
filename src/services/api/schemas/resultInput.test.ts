import { describe, expect, it } from "vitest";

import { resultInputSchema } from "./resultInput";

const input = {
  surveyId: "606d83eb-9e9c-4380-8006-447f27000000",
  sessionId: "3f0c2a52-0c43-4a3b-9a55-1f6c2f1f0b7e",
  prioritizedCategories: ["64ff8d13-f229-4b51-8650-31b687000000"],
  answers: [{ questionId: "q1", answerId: "a1" }],
};

describe("resultInputSchema", () => {
  describe("given the body the app posts", () => {
    it("accepts it, leaving out the demographics", () => {
      expect(
        resultInputSchema.parse({
          ...input,
          demographics: {
            age: "30",
            gender: "female",
            residenceAreaSize: "village",
            education: "higher",
          },
        }),
      ).toEqual(input);
    });
  });

  describe("given a body without the survey, the session or the answers", () => {
    it("refuses it", () => {
      expect(
        resultInputSchema.safeParse({ ...input, surveyId: "" }).success,
      ).toBe(false);
      expect(
        resultInputSchema.safeParse({ ...input, sessionId: undefined }).success,
      ).toBe(false);
      expect(
        resultInputSchema.safeParse({
          ...input,
          answers: [{ questionId: "q1" }],
        }).success,
      ).toBe(false);
    });
  });
});
