import { describe, expect, it } from "vitest";

import { fillAvatarPaints } from "./fillAvatarPaints";

describe("fillAvatarPaints()", () => {
  describe("given tokens of the avatar's paints", () => {
    it("fills each with its colour", () => {
      expect(
        fillAvatarPaints('<path fill="{skin}"/><rect fill="{hairShade}"/>', {
          skin: "#F8DAC5",
          hairShade: "#8A6334",
        }),
      ).toBe('<path fill="#F8DAC5"/><rect fill="#8A6334"/>');
    });
  });

  describe("given a token with a factor", () => {
    it("fills it with the colour shaded by the factor", () => {
      expect(
        fillAvatarPaints('<path fill="{clothing*0.82}"/>', {
          clothing: "#DCC69A",
        }),
      ).toBe('<path fill="#b4a27e"/>');
    });
  });

  describe("given a token the avatar does not set", () => {
    it("fills a clothing swatch by its id", () => {
      expect(fillAvatarPaints('<path fill="{black}"/>', {})).toBe(
        '<path fill="#1E2427"/>',
      );
    });

    it("draws anything else as nothing", () => {
      expect(fillAvatarPaints('<path fill="{collar}"/>', {})).toBe(
        '<path fill="none"/>',
      );
      expect(fillAvatarPaints('<path fill="{constructor}"/>', {})).toBe(
        '<path fill="none"/>',
      );
    });
  });
});
