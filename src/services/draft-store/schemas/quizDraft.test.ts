import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { configPairSchema, quizDraftSchema } from "./quizDraft";

describe("quizDraftSchema", () => {
  describe("given a valid draft", () => {
    it("accepts it", () => {
      expect(quizDraftSchema.safeParse(createTestDraft()).success).toBe(true);
    });
  });

  describe("given a status the editor does not know", () => {
    it("refuses it", () => {
      expect(
        quizDraftSchema.safeParse({ ...createTestDraft(), status: "removed" })
          .success,
      ).toBe(false);
    });
  });

  describe("given an orientation of a kind the tables do not know", () => {
    it("accepts it - kinds are open", () => {
      const draft = createTestDraft();

      draft.orientations[0].kind = "movement";

      expect(quizDraftSchema.safeParse(draft).success).toBe(true);
    });
  });
});

describe("configPairSchema", () => {
  describe("given a string, a number or a boolean value", () => {
    it("accepts it", () => {
      for (const value of ["a", 1.25, true]) {
        expect(configPairSchema.safeParse({ key: "k", value }).success).toBe(
          true,
        );
      }
    });
  });

  describe("given a nested value or a blank key", () => {
    it("refuses it", () => {
      expect(
        configPairSchema.safeParse({ key: "k", value: { a: 1 } }).success,
      ).toBe(false);
      expect(configPairSchema.safeParse({ key: " ", value: 1 }).success).toBe(
        false,
      );
    });
  });
});
