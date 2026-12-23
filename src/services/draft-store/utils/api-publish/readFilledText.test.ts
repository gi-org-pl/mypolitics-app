import { describe, expect, it } from "vitest";

import type { Copy } from "@/types/quiz-draft";

import { readFilledText } from "./readFilledText";

const copies: Copy[] = [
  { key: "name", lang: "pl", value: "Nazwa" },
  { key: "name", lang: "en", value: "Name" },
  { key: "name", lang: "uk", value: "" },
  { key: "slogan", lang: "en", value: "Only English" },
];

describe("readFilledText()", () => {
  describe("given a text in the language asked for", () => {
    it("gives that text", () => {
      expect(readFilledText(copies, "name", "en", "pl")).toBe("Name");
    });
  });

  describe("given a text that is empty in the language asked for", () => {
    it("gives the default language's text", () => {
      expect(readFilledText(copies, "name", "uk", "pl")).toBe("Nazwa");
    });
  });

  describe("given a text missing in the language asked for", () => {
    it("gives the default language's text", () => {
      expect(readFilledText(copies, "name", "de", "pl")).toBe("Nazwa");
    });
  });

  describe("given a text in neither language, but in another one", () => {
    it("gives the text of that other language", () => {
      expect(readFilledText(copies, "slogan", "uk", "pl")).toBe("Only English");
    });
  });

  describe("given a text in no language", () => {
    it("gives an empty text", () => {
      expect(readFilledText(copies, "missing", "pl", "pl")).toBe("");
      expect(
        readFilledText(
          [{ key: "name", lang: "en", value: " " }],
          "name",
          "pl",
          "pl",
        ),
      ).toBe("");
    });
  });

  describe("given a text of spaces only in the language asked for", () => {
    const blank: Copy = { key: "name", lang: "uk", value: "  " };

    it("gives the default language's text", () => {
      expect(readFilledText([...copies, blank], "name", "uk", "pl")).toBe(
        "Nazwa",
      );
    });

    it("gives another language's when the default one has only spaces too", () => {
      expect(
        readFilledText(
          [
            { key: "name", lang: "pl", value: " " },
            blank,
            { key: "name", lang: "en", value: "Name" },
          ],
          "name",
          "uk",
          "pl",
        ),
      ).toBe("Name");
    });
  });
});
