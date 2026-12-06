import { describe, expect, it } from "vitest";

import { AVATAR_OUTFIT_DRAWINGS } from "@/constants/avatar/avatarOutfitDrawings";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarPreset } from "@/types/avatar";

import { drawAvatarStyle01 } from "./drawAvatarStyle01";

const DISC = "#27B899";
const figure = (
  preset: AvatarPreset,
  change: Partial<AvatarConfig> = {},
): AvatarConfig => ({
  style: "01",
  symbol: "heart",
  preset,
  ...AVATAR_PRESETS[preset],
  ...change,
});
const markupOf = (layer: { markup: string }) => layer.markup;
const { chest, neck, mouth } = AVATAR_OUTFIT_DRAWINGS;

describe("drawAvatarStyle01()", () => {
  describe("given an avatar of style 01", () => {
    it("draws the figure on the disc, left of the centre, with the badge", () => {
      const svg = drawAvatarStyle01(figure("m"), DISC);

      expect(svg).toMatch(
        /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 32 32"><defs><clipPath id="figure">/,
      );
      expect(svg).toContain(
        `<circle cx="16" cy="16" r="16" fill="${DISC}"/><g clip-path="url(#figure)"><g transform="translate(-2.6 0.4)">`,
      );
      expect(svg).toContain('<circle cx="22.15" cy="22.15" r="7.3"');
    });
  });

  describe("given the cross as the symbol", () => {
    it("wears a big cross with M and a pendant with K", () => {
      const cross = (preset: AvatarPreset) =>
        drawAvatarStyle01(figure(preset, { symbol: "cross" }), DISC);

      expect(cross("m")).toContain(chest.bigCross.layers[0].markup);
      expect(cross("f")).toContain(chest.pendantCross.layers[0].markup);
    });
  });

  describe("given the bow tie as the symbol", () => {
    it("wears it in place of the neckwear, black with M and red with K", () => {
      const bowtie = (preset: AvatarPreset) =>
        drawAvatarStyle01(
          figure(preset, {
            symbol: "bowtie",
            parts: { ...AVATAR_PRESETS[preset].parts, neck: "tie" },
            colors: { ...AVATAR_PRESETS[preset].colors, neck: "navy" },
          }),
          DISC,
        );

      expect(bowtie("m")).toContain(
        '<path d="M16 23L10 19.6V26.4ZM16 23L22 19.6V26.4Z" fill="#1E2427"/>',
      );
      expect(bowtie("f")).toContain(
        '<path d="M16 23L10 19.6V26.4ZM16 23L22 19.6V26.4Z" fill="#E43235"/>',
      );
      expect(bowtie("m")).not.toContain("M15 21.6H17L16.8 23.2");
    });
  });

  describe("given the striped tie as the symbol", () => {
    it("wears it", () => {
      expect(
        drawAvatarStyle01(figure("f", { symbol: "stripedTie" }), DISC),
      ).toContain(neck.stripedTie.layers.map(markupOf).join(""));
    });
  });

  describe("given a moustache", () => {
    it("draws the mouth under it instead of the chosen mouth", () => {
      const svg = drawAvatarStyle01(
        figure("m", {
          parts: { ...AVATAR_PRESETS.m.parts, facialHair: "handlebar" },
        }),
        DISC,
      );

      expect(svg).toContain(
        '<rect x="14.8" y="16.9" width="2.4" height="0.9" rx="0.45" fill="#8E4A42"/>',
      );
      expect(svg).not.toContain(mouth.smile.layers[0].markup);
    });
  });

  describe("given the gingham shirt", () => {
    it("clips its checks to the body", () => {
      const svg = drawAvatarStyle01(
        figure("f", { parts: { ...AVATAR_PRESETS.f.parts, top: "gingham" } }),
        DISC,
      );

      expect(svg).toContain(
        '<defs><clipPath id="body"><path d="M0 40V26.6C0 23.4 3.6 21.6 8.6 21.1L13.8 20.4H18.2L23.4 21.1C28.4 21.6 32 23.4 32 26.6V40Z"/></clipPath>',
      );
      expect(svg).toContain('<g clip-path="url(#body)">');
    });
  });

  describe("given hair at the back that covers the ears", () => {
    it("draws no ears", () => {
      const ears = '<ellipse cx="11.1" cy="12.6"';
      const withHair = (hairBack: string) =>
        drawAvatarStyle01(
          figure("f", { parts: { ...AVATAR_PRESETS.f.parts, hairBack } }),
          DISC,
        );

      expect(withHair("bob")).not.toContain(ears);
      expect(withHair("bun")).toContain(ears);
    });
  });
});
