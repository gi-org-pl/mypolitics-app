import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_KEYWORDS } from "@/constants/avatar/avatarSymbolKeywords";
import { AVATAR_SYMBOL_ICONS } from "@/constants/orientation-icon/avatarSymbolIcons";

import { suggestAvatarSymbols } from "./suggestAvatarSymbols";

describe("suggestAvatarSymbols()", () => {
  describe("given the names of the V8 design", () => {
    it.each([
      ["Rowerzysta", ["bicycle", "leaf", "tree", "pin", "bus", "sun"]],
      ["Europejczyk", ["eu", "globe", "star", "flag", "dove", "scroll"]],
      [
        "Niskie podatki",
        ["coin", "chart", "scales", "house", "factory", "scroll"],
      ],
    ])("suggests for %s what V8 shows", (name, symbols) => {
      expect(suggestAvatarSymbols(name)).toEqual(symbols);
    });
  });

  describe("given a name of several fitting words", () => {
    it("takes the words in turn, without repeating a symbol, at most six", () => {
      expect(suggestAvatarSymbols("Zielony transport")).toEqual([
        "leaf",
        "tree",
        "recycle",
        "turbine",
        "solar",
        "sun",
      ]);
      expect(suggestAvatarSymbols("Kolej i rower")).toEqual([
        "train",
        "bus",
        "pin",
        "bicycle",
        "leaf",
        "tree",
      ]);
    });
  });

  describe("given a word that begins with more than one keyword", () => {
    it("uses the longest", () => {
      expect(suggestAvatarSymbols("Prawicowiec")[0]).toBe("eagle");
      expect(suggestAvatarSymbols("Praworządność")[0]).toBe("scales");
    });
  });

  describe("given letters with diacritics and capitals", () => {
    it("reads them as the keywords are written", () => {
      expect(suggestAvatarSymbols("BUDŻET")[0]).toBe("coin");
    });
  });

  describe("given a name no keyword fits, or none", () => {
    it.each(["Kot", "", "   "])("suggests nothing for %j", (name) => {
      expect(suggestAvatarSymbols(name)).toEqual([]);
    });
  });

  describe("given the keyword table", () => {
    it("names only symbols with an icon of the set", () => {
      for (const symbols of Object.values(AVATAR_SYMBOL_KEYWORDS)) {
        for (const symbol of symbols) {
          expect(Object.hasOwn(AVATAR_SYMBOL_ICONS, symbol)).toBe(true);
        }
      }
    });
  });
});
