import { describe, expect, it } from "vitest";

import { surveyStatusChangeSchema } from "./surveyStatusChange";

describe("surveyStatusChangeSchema", () => {
  describe("given a quiz sent back with a note", () => {
    it("reads the status and the note", () => {
      expect(
        surveyStatusChangeSchema.parse({
          surveyId: "s1",
          status: "DRAFT",
          reviewNote: " Popraw pytanie 4. ",
        }),
      ).toEqual({ status: "DRAFT", reviewNote: "Popraw pytanie 4." });
    });
  });

  describe("given an approved quiz without a note", () => {
    it("reads no note", () => {
      expect(
        surveyStatusChangeSchema.parse({
          status: "PUBLISHED",
          reviewNote: null,
        }),
      ).toEqual({ status: "PUBLISHED", reviewNote: undefined });
    });
  });

  describe("given a status the app does not know", () => {
    it("fails", () => {
      expect(
        surveyStatusChangeSchema.safeParse({ status: "ARCHIVED" }).success,
      ).toBe(false);
    });
  });
});
