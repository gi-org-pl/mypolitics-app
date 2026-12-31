import { describe, expect, it } from "vitest";

import { getFirstParagraph } from "./getFirstParagraph";

describe("getFirstParagraph()", () => {
  describe("given text of several paragraphs", () => {
    it.each([
      ["an empty line", "First.\n\nSecond.\n\nThird."],
      ["an empty line of Windows", "First.\r\n\r\nSecond."],
      ["a line of spaces", "First.\n  \nSecond."],
      ["empty lines before the text", "\n\nFirst.\n\nSecond."],
    ])("returns the first one, given %s", (_, text) => {
      expect(getFirstParagraph(text)).toBe("First.");
    });
  });

  describe("given text of one paragraph", () => {
    it("returns it whole, its line breaks kept", () => {
      expect(getFirstParagraph("First line.\nSecond line.")).toBe(
        "First line.\nSecond line.",
      );
    });
  });

  describe("given an empty text", () => {
    it("returns an empty string", () => {
      expect(getFirstParagraph("")).toBe("");
    });
  });
});
