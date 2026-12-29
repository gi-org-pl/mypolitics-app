import { describe, expect, it } from "vitest";

import { shortenText } from "./shortenText";

describe("shortenText()", () => {
  describe("given a text that fits", () => {
    it.each(["", "one two", "exactly 10"])("keeps %j as it is", (text) => {
      expect(shortenText(text, 10)).toBe(text);
    });
  });

  describe("given a longer text", () => {
    it.each([
      ["one two three", 10, "one two…"],
      ["one two three", 8, "one two…"],
      ["one two three", 7, "one…"],
      ["one, two three", 5, "one…"],
      ["one - two three", 7, "one…"],
    ])(
      "ends %j of at most %i characters at a word",
      (text, limit, expected) => {
        expect(shortenText(text, limit)).toBe(expected);
      },
    );
  });

  describe("given one long word", () => {
    it("cuts it, never inside a character", () => {
      expect(shortenText("abcdefgh", 5)).toBe("abcd…");
      expect(shortenText("😀😀😀😀", 3)).toBe("😀😀…");
    });
  });
});
