import { describe, expect, it } from "vitest";

import { decodeMarkdownCharacters } from "./decodeMarkdownCharacters";

describe("decodeMarkdownCharacters()", () => {
  describe("given escaped characters and entities", () => {
    it.each([
      ["Q&amp;A", "Q&A"],
      ["&lt;18 i &gt;65", "<18 i >65"],
      ["2 \\* 3 i a\\_b", "2 * 3 i a_b"],
      ["&nbsp;", "\xA0"],
      ["&amp;lt;", "&lt;"],
      ["a \\\\ b", "a \\ b"],
    ])("reads %j as %j", (markdown, text) => {
      expect(decodeMarkdownCharacters(markdown)).toBe(text);
    });
  });

  describe("given a backslash before a letter", () => {
    it("keeps it", () => {
      expect(decodeMarkdownCharacters("a\\b")).toBe("a\\b");
    });
  });
});
