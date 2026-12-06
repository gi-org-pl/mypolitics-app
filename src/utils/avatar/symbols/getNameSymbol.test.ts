import { describe, expect, it } from "vitest";

import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";

import { getNameSymbol } from "./getNameSymbol";

describe("getNameSymbol()", () => {
  describe("given a name a keyword fits", () => {
    it("is the best match for it", () => {
      expect(getNameSymbol("Rowerzysta")).toBe("bicycle");
    });
  });

  describe("given a name no keyword fits", () => {
    it("is the first symbol of the first category", () => {
      expect(getNameSymbol("Qwerty")).toBe(AVATAR_DEFAULT_SYMBOL);
      expect(getNameSymbol("")).toBe(AVATAR_DEFAULT_SYMBOL);
    });
  });
});
