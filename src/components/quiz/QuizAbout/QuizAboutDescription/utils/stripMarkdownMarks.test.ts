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
