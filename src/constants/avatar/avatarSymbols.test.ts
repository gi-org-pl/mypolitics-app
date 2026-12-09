import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_CATEGORIES, AVATAR_SYMBOL_NAMES } from "./avatarSymbols";

describe("AVATAR_SYMBOL_CATEGORIES", () => {
  describe("given the library", () => {
    it("holds 64 named symbols, each in exactly one of 4 categories", () => {
      const inCategories = AVATAR_SYMBOL_CATEGORIES.flatMap(
        ({ symbols }) => symbols,
      );

      expect(AVATAR_SYMBOL_CATEGORIES).toHaveLength(4);
      expect(Object.keys(AVATAR_SYMBOL_NAMES)).toHaveLength(64);
      expect(new Set(inCategories).size).toBe(64);
      expect([...inCategories].sort()).toEqual(
        Object.keys(AVATAR_SYMBOL_NAMES).sort(),
      );
    });
  });
});
