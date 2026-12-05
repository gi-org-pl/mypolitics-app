import { describe, expect, it } from "vitest";

import { escapeXml } from "./escapeXml";

describe("escapeXml()", () => {
  describe("given text with the characters XML reserves", () => {
    it("replaces each with its entity", () => {
      expect(escapeXml(`a&b<c>d"e'f`)).toBe("a&amp;b&lt;c&gt;d&quot;e&apos;f");
    });
  });

  describe("given plain text", () => {
    it("leaves it as it is", () => {
      expect(escapeXml("https://mypolitics.pl/terms")).toBe(
        "https://mypolitics.pl/terms",
      );
    });
  });
});
