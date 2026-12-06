import { describe, expect, it } from "vitest";

import type { AvatarPartDrawing } from "@/types/avatar";

import { drawAvatarPart } from "./drawAvatarPart";

const BLAZER: AvatarPartDrawing = {
  layers: [
    { markup: '<path d="body" fill="{clothing}"/>' },
    { markup: '<path d="collar" fill="{collar}"/>', when: "collar" },
    { markup: '<path d="v" fill="{skinShade}"/>', unless: "collar" },
    { markup: '<path d="inner" fill="{clothingInner}"/>' },
  ],
  defaults: { clothingInner: "white" },
};

describe("drawAvatarPart()", () => {
  describe("given no part", () => {
    it("draws nothing", () => {
      expect(drawAvatarPart(undefined, { clothing: "#24364F" })).toBe("");
    });
  });

  describe("given a part with layers under a condition", () => {
    it("draws the layer of a paint that is set, not the one it rules out", () => {
      expect(
        drawAvatarPart(BLAZER, {
          clothing: "#24364F",
          collar: "#FFFFFF",
          clothingInner: "#9CBCEB",
        }),
      ).toBe(
        '<path d="body" fill="#24364F"/><path d="collar" fill="#FFFFFF"/><path d="inner" fill="#9CBCEB"/>',
      );
    });

    it("draws the other layer when the paint is not set", () => {
      expect(
        drawAvatarPart(BLAZER, { clothing: "#24364F", skinShade: "#E8C0A6" }),
      ).toBe(
        '<path d="body" fill="#24364F"/><path d="v" fill="#E8C0A6"/><path d="inner" fill="#FFFFFF"/>',
      );
    });
  });

  describe("given a default of a paint the avatar does not set", () => {
    it("fills it from the avatar's paints, shaded where it says so", () => {
      expect(
        drawAvatarPart(
          {
            layers: [{ markup: '<path fill="{lapel}"/>' }],
            defaults: { lapel: "clothing*0.5" },
          },
          { clothing: "#202020" },
        ),
      ).toBe('<path fill="#101010"/>');
    });
  });
});
