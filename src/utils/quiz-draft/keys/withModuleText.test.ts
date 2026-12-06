import { describe, expect, it } from "vitest";

import { withModuleText } from "./withModuleText";

describe("withModuleText()", () => {
  describe("given a text in other languages and a new text for one", () => {
    it("replaces that language and keeps the others", () => {
      expect(
        withModuleText({ pl: "Opis", en: "Description" }, "pl", "Nowy"),
      ).toEqual({
        en: "Description",
        pl: "Nowy",
      });
    });
  });

  describe("given no value yet", () => {
    it("holds the text alone", () => {
      expect(withModuleText(undefined, "pl", "Opis")).toEqual({ pl: "Opis" });
    });
  });

  describe("given a value that is not a text per language", () => {
    it("starts from nothing", () => {
      expect(withModuleText(50, "pl", "Opis")).toEqual({ pl: "Opis" });
    });
  });

  describe("given an empty text", () => {
    it("takes the language out and keeps the others", () => {
      expect(
        withModuleText({ pl: "Opis", en: "Description" }, "pl", ""),
      ).toEqual({
        en: "Description",
      });
    });

    it("leaves nothing when no language has a text any more", () => {
      expect(withModuleText({ pl: "Opis" }, "pl", "")).toBe(undefined);
      expect(withModuleText(undefined, "pl", "")).toBe(undefined);
    });
  });
});
