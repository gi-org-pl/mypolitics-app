import { describe, expect, it } from "vitest";

import { toPolishText } from "./toPolishText";

describe("toPolishText", () => {
  describe("given a text in the languages of the old site", () => {
    it("is its Polish, trimmed", () => {
      const text = { pl: "  Lewica ", en: "Left", fr: null };

      expect(toPolishText(text)).toBe("Lewica");
    });

    it("is null when it has no Polish, or only blanks", () => {
      expect(toPolishText({ pl: null })).toBeNull();
      expect(toPolishText({ pl: "   " })).toBeNull();
      expect(toPolishText({})).toBeNull();
    });
  });

  describe("given a plain text", () => {
    it("takes it as Polish", () => {
      expect(toPolishText(" Prawica ")).toBe("Prawica");
      expect(toPolishText("")).toBeNull();
    });
  });

  describe("given no text", () => {
    it("is null", () => {
      expect(toPolishText(null)).toBeNull();
      expect(toPolishText(undefined)).toBeNull();
    });
  });
});
