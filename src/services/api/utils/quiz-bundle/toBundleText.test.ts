import { describe, expect, it } from "vitest";

import { toBundleText } from "./toBundleText";

describe("toBundleText", () => {
  describe("given a text in the languages of the old site", () => {
    it("is its Polish, trimmed", () => {
      const text = { pl: "  Lewica ", en: "Left", fr: null };

      expect(toBundleText(text)).toEqual({ pl: "Lewica" });
    });

    it("is null when it has no Polish, or only blanks", () => {
      expect(toBundleText({ pl: null })).toBeNull();
      expect(toBundleText({ pl: "   " })).toBeNull();
      expect(toBundleText({})).toBeNull();
    });
  });

  describe("given a plain text", () => {
    it("takes it as Polish", () => {
      expect(toBundleText(" Prawica ")).toEqual({ pl: "Prawica" });
      expect(toBundleText("")).toBeNull();
    });
  });

  describe("given no text", () => {
    it("is null", () => {
      expect(toBundleText(null)).toBeNull();
      expect(toBundleText(undefined)).toBeNull();
    });
  });
});
