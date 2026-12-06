import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { drawAvatarStyle04 } from "./drawAvatarStyle04";

const SILHOUETTE: AvatarConfig = {
  style: "04",
  symbol: "eu",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("drawAvatarStyle04()", () => {
  describe("given an avatar of style 04", () => {
    it("draws the figure in dark shades of the disc colour, with the badge", () => {
      const svg = drawAvatarStyle04(SILHOUETTE, "#3f7fbf");

      expect(svg).toContain('<circle cx="16" cy="16" r="16" fill="#3f7fbf"/>');
      expect(svg).toContain(
        '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 34 23.4 34 26.6V40Z" fill="#1f405e"/>',
      );
      expect(svg).toContain('fill="#29557d"');
      expect(svg).toContain('<circle cx="22.15" cy="22.15" r="7.3"');
    });

    it("has no face: no eyes, brows, nose or mouth", () => {
      const svg = drawAvatarStyle04(SILHOUETTE, "#3f7fbf");

      expect(svg).not.toContain('cx="14.1" cy="11.95"');
      expect(svg).not.toContain('x="12.9" y="9.6"');
      expect(svg).not.toContain("M15.3 14.3");
    });
  });

  describe("given a disc that is not a hex colour", () => {
    it("draws the silhouette in the disc colour as it is", () => {
      expect(drawAvatarStyle04(SILHOUETTE, "red")).toContain(
        '<path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 34 23.4 34 26.6V40Z" fill="red"/>',
      );
    });
  });

  describe("given stubble", () => {
    it("does not draw it", () => {
      expect(drawAvatarStyle04(SILHOUETTE, "#3f7fbf")).not.toContain(
        "M11.5 12.6C11.6 16.6",
      );
    });
  });

  describe("given a beard", () => {
    it("draws it in the shade of the body", () => {
      expect(
        drawAvatarStyle04(
          {
            ...SILHOUETTE,
            parts: { ...SILHOUETTE.parts, facialHair: "beard" },
          },
          "#3f7fbf",
        ),
      ).toContain(
        '20.7 12.2C20.2 14.2 19.1 15 17.9 15.1C17.1 14.5 14.9 14.5 14.1 15.1C12.9 15 11.8 14.2 11.3 12.2Z" fill="#1f405e"/>',
      );
    });
  });
});
