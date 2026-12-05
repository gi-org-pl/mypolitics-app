import { describe, expect, it } from "vitest";

import { toSlug } from "./toSlug";

describe("toSlug()", () => {
  describe("given a Polish heading", () => {
    it("drops the diacritics, ł included, and joins the words with dashes", () => {
      expect(toSlug("Używane pliki cookies")).toBe("uzywane-pliki-cookies");
      expect(toSlug("Zażółć gęślą jaźń ŁÓDŹ")).toBe("zazolc-gesla-jazn-lodz");
    });
  });

  describe("given numbering and punctuation", () => {
    it("treats them as separators and trims the ends", () => {
      expect(toSlug("I. Pojęcia ogólne")).toBe("i-pojecia-ogolne");
      expect(toSlug("Jakie dane są gromadzone?")).toBe(
        "jakie-dane-sa-gromadzone",
      );
      expect(toSlug("  --Wersja 2.0--  ")).toBe("wersja-2-0");
    });
  });

  describe("given a text without letters or digits", () => {
    it("returns an empty slug", () => {
      expect(toSlug("")).toBe("");
      expect(toSlug(" ?! ")).toBe("");
    });
  });
});
