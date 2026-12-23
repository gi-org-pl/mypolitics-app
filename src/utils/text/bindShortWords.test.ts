import { describe, expect, it } from "vitest";

import { bindShortWords } from "./bindShortWords";

describe("bindShortWords()", () => {
  describe("given one-letter words and numbers", () => {
    it("holds each to the word after it", () => {
      expect(bindShortWords("Partie i w Sejmie, 15 pytań")).toBe(
        "Partie i\u00A0w\u00A0Sejmie, 15\u00A0pytań",
      );
    });
  });

  describe("given longer words that end with such a letter", () => {
    it("leaves the text as it is", () => {
      expect(bindShortWords("Zmiany klimatu na świecie")).toBe(
        "Zmiany klimatu na świecie",
      );
    });
  });
});
