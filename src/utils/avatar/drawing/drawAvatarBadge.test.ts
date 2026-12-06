import { describe, expect, it } from "vitest";

import { AVATAR_SYMBOL_DRAWINGS } from "@/constants/avatar/avatarSymbolDrawings";

import { drawAvatarBadge } from "./drawAvatarBadge";

describe("drawAvatarBadge()", () => {
  describe("given the disc colour and a symbol", () => {
    it("draws the white circle tangent to the disc at 45 degrees, ringed in the disc colour, with the symbol in it", () => {
      expect(drawAvatarBadge("#2a9d8f", "bicycle", "disc")).toBe(
        '<g clip-path="url(#disc)"><circle cx="22.15" cy="22.15" r="8.4" fill="#2a9d8f"/><circle cx="22.15" cy="22.15" r="7.3" fill="#FFFFFF"/></g>' +
          `<g transform="translate(22.15 22.15) scale(0.92)">${AVATAR_SYMBOL_DRAWINGS.bicycle}</g>`,
      );
    });
  });
});
