import { describe, expect, it } from "vitest";

import { stripMarkdownMarks } from "./stripMarkdownMarks";

describe("stripMarkdownMarks()", () => {
  describe("given the formats of the editor", () => {
    it.each([
      ["**Sześć pytań** o *transport*", "Sześć pytań o transport"],
      ["***ważne***", "ważne"],
      ["- 3 kategorie", "3 kategorie"],
      ["-", ""],
      ["Zobacz [opis](https://mypolitics.pl).", "Zobacz opis."],
      ["[Sejm](https://pl.wikipedia.org/wiki/Sejm_(Polska)) RP", "Sejm RP"],
      ["[*opis* i **wynik**](https://x.pl)", "opis i wynik"],
    ])("reads %j as %j", (markdown, text) => {
      expect(stripMarkdownMarks(markdown)).toBe(text);
    });
  });

  describe("given a very long line", () => {
    it("leaves brackets that open no link alone", () => {
      const line = "[".repeat(100_000);

      expect(stripMarkdownMarks(line)).toBe(line);
    });

    it("reads a link with a text up to the limit, and leaves a longer one", () => {
      const link = (length: number) => `[${"a".repeat(length)}](https://x.pl)`;

      expect(stripMarkdownMarks(link(500))).toBe("a".repeat(500));
      expect(stripMarkdownMarks(link(501))).toBe(link(501));
    });

    it("still reads the link at its end", () => {
      const text = "słowo ".repeat(20_000);

      expect(stripMarkdownMarks(`${text}[opis](https://x.pl)`)).toBe(
        `${text}opis`,
      );
    });
  });

  describe("given the same characters as plain text", () => {
    it.each([
      "uczestnik*czka i autor*ka",
      "2 * 3 * 4",
      "1. Czytaj uważnie",
      "-5 stopni",
      "Pytanie [1] (nowe)",
      "\\*bez kursywy\\* i \\[opis\\](https://x.pl)",
    ])("leaves %j alone", (text) => {
      expect(stripMarkdownMarks(text)).toBe(text);
    });
  });
});
