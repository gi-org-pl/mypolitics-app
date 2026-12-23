import { describe, expect, it } from "vitest";

import { countCharacters } from "./countCharacters";

describe("countCharacters()", () => {
  describe("given letters, also with diacritics", () => {
    it("counts each", () => {
      expect(countCharacters("")).toBe(0);
      expect(countCharacters("zażółć")).toBe(6);
    });
  });

  describe("given emoji", () => {
    it("counts one for each", () => {
      expect(countCharacters("haslo\u{1F600}\u{1F600}")).toBe(7);
    });

    it("does not count a variation selector", () => {
      expect(countCharacters("\u2764\uFE0F")).toBe(1);
    });
  });
});
