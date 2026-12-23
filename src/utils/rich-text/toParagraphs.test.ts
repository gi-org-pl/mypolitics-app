import { describe, expect, it } from "vitest";

import { toParagraphs } from "./toParagraphs";

describe("toParagraphs()", () => {
  describe("given line breaks and marks of bold text", () => {
    it("keeps the paragraphs and drops the marks", () => {
      expect(
        toParagraphs("**20 pytań!** Sprawdź się.\n\n Powodzenia. \n"),
      ).toEqual(["20 pytań! Sprawdź się.", "Powodzenia."]);
    });
  });

  describe("given one line", () => {
    it("is one paragraph", () => {
      expect(toParagraphs("Zmierz swoją męskość")).toEqual([
        "Zmierz swoją męskość",
      ]);
    });
  });

  describe("given Markdown written in the editor", () => {
    it("keeps only its text", () => {
      expect(
        toParagraphs(
          "Q&amp;A o *transporcie*:\n\n- 2 \\* 3 pytania\n- [opis](https://x.pl)\n\n&nbsp;\n\nPowodzenia",
        ),
      ).toEqual(["Q&A o transporcie:", "2 * 3 pytania", "opis", "Powodzenia"]);
    });
  });
});
