import { describe, expect, it } from "vitest";

import { isSectionCopy } from "./isSectionCopy";

describe("isSectionCopy()", () => {
  describe("given a value held per language", () => {
    it("is a copy, whatever its key", () => {
      expect(isSectionCopy("marker", { pl: "50" })).toBe(true);
    });
  });

  describe("given a single text under a key whose kind is a text", () => {
    it("is a copy", () => {
      expect(isSectionCopy("title", "Wynik")).toBe(true);
    });
  });

  describe("given a setting", () => {
    it.each([
      ["marker", 50],
      ["selection", "all"],
      ["color.topLeft", "#FF0000"],
      ["unknownKey", "value"],
    ])("is no copy: %s", (key, value) => {
      expect(isSectionCopy(key, value)).toBe(false);
    });
  });
});
