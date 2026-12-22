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
});
