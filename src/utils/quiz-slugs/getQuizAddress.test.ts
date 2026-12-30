import { describe, expect, it } from "vitest";

import { getQuizAddress } from "./getQuizAddress";

const QUIZ = {
  id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
  projectId: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
};

describe("getQuizAddress()", () => {
  describe("given a quiz with slugs", () => {
    it("is the main one", () => {
      expect(getQuizAddress({ ...QUIZ, slugs: ["woda", "stary-adres"] })).toBe(
        "woda",
      );
    });
  });

  describe("given a version a newer one replaced", () => {
    it("is the address of the newer one", () => {
      expect(
        getQuizAddress({ ...QUIZ, address: "woda", slugs: ["stary-adres"] }),
      ).toBe("woda");
    });
  });

  describe("given a quiz without slugs", () => {
    it("is its identifier, whatever its project", () => {
      expect(getQuizAddress(QUIZ)).toBe(QUIZ.id);
      expect(getQuizAddress({ ...QUIZ, slugs: [] })).toBe(QUIZ.id);
    });
  });
});
