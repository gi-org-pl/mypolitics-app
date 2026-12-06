import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_CATEGORIES } from "@/constants/avatar/avatarSymbols";

import { findAvatarSymbols } from "./findAvatarSymbols";

const NAMES: Record<string, string> = {
  plflag: "flaga PL",
  eu: "flaga UE",
  flag: "flaga (dowolny kolor)",
  wheat: "kłos",
};
const nameOf = (symbol: string) => NAMES[symbol] ?? symbol;
const ALL = AVATAR_SYMBOL_CATEGORIES.flatMap(({ symbols }) => symbols);

describe("findAvatarSymbols()", () => {
  describe("given no search and no category", () => {
    it("gives all 60 symbols in the library's order", () => {
      expect(findAvatarSymbols("", undefined, nameOf)).toEqual(ALL);
      expect(ALL).toHaveLength(60);
    });
  });

  describe("given a category", () => {
    it("gives its symbols only", () => {
      expect(findAvatarSymbols("", "values", nameOf)).toEqual(
        AVATAR_SYMBOL_CATEGORIES[1].symbols,
      );
    });
  });

  describe("given a search", () => {
    it("matches the names, ignoring case, diacritics and the space around it", () => {
      expect(findAvatarSymbols(" FLAGA ", undefined, nameOf)).toEqual([
        "eu",
        "plflag",
        "flag",
      ]);
      expect(findAvatarSymbols("klos", undefined, nameOf)).toEqual(["wheat"]);
    });

    it("searches within the category", () => {
      expect(findAvatarSymbols("flaga", "society", nameOf)).toEqual([]);
    });
  });
});
