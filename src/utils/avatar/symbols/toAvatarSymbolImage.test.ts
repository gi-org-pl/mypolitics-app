import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";

import { toAvatarSymbolImage } from "./toAvatarSymbolImage";

describe("toAvatarSymbolImage()", () => {
  describe("given a symbol of the library", () => {
    it("is its drawing on its own, as an SVG image address", () => {
      const address = toAvatarSymbolImage("rose") ?? "";

      expect(address.startsWith("data:image/svg+xml,")).toBe(true);
      expect(decodeURIComponent(address)).toContain(
        `viewBox="-7 -7 14 14">${AVATAR_SYMBOL_DRAWINGS.rose}</svg>`,
      );
    });
  });

  describe("given an unknown symbol", () => {
    it.each(["logo", "constructor"])("gives nothing for %s", (symbol) => {
      expect(toAvatarSymbolImage(symbol)).toBeUndefined();
    });
  });
});
