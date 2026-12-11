import { describe, expect, it } from "vitest";

import { isQuizAddress } from "./isQuizAddress";

describe("isQuizAddress()", () => {
  describe("given an identifier of the API", () => {
    it("can name a quiz", () => {
      expect(isQuizAddress("4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b")).toBe(true);
    });
  });

  describe("given a slug by the API's rules", () => {
    it("can name a quiz, in any letter case", () => {
      expect(isQuizAddress("woda-w-miescie")).toBe(true);
      expect(isQuizAddress("Woda-W-Miescie")).toBe(true);
      expect(isQuizAddress("a".repeat(100))).toBe(true);
    });
  });

  describe("given a word of the API's own survey addresses", () => {
    it("cannot, in any letter case", () => {
      expect(isQuizAddress("all")).toBe(false);
      expect(isQuizAddress("review-queue")).toBe(false);
      expect(isQuizAddress("ALL")).toBe(false);
    });
  });

  describe("given anything else", () => {
    it("cannot", () => {
      for (const text of [
        "",
        "..",
        "../result/a b?lang=en",
        "dwa--myslniki",
        "-woda",
        "zażółć",
        "a".repeat(101),
      ]) {
        expect(isQuizAddress(text)).toBe(false);
      }
    });
  });
});
