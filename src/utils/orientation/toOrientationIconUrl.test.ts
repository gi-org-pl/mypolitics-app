import { describe, expect, it } from "vitest";

import {
  ORIENTATION_ICON_HEIGHT,
  ORIENTATION_ICONS,
} from "@/constants/orientation-icon/orientationIcons";
import { getImageKind } from "@/utils/url/getImageKind";

import { toOrientationIconUrl } from "./toOrientationIconUrl";

const toSvg = (url?: string) =>
  decodeURIComponent((url ?? "").replace("data:image/svg+xml,", ""));

describe("toOrientationIconUrl()", () => {
  describe("given the id of a Font Awesome icon of the set", () => {
    const url = toOrientationIconUrl("fa-scale-balanced");

    it("gives the icon as an SVG written into the address, drawn as a glyph", () => {
      expect(url).toMatch(/^data:image\/svg\+xml,/);
      expect(getImageKind(url)).toBe("glyph");
    });

    it("draws it white, on its own grid, at the height of the identity quiz's icons", () => {
      const svg = toSvg(url);

      expect(svg).toContain('viewBox="0 0 640 512"');
      expect(svg).toContain(`height="${ORIENTATION_ICON_HEIGHT}"`);
      expect(svg).toContain('width="23.75"');
      expect(svg).toContain('color="#fff"');
      expect(svg).toContain('fill="currentColor"');
    });
  });

  describe("given the colour of the orientation", () => {
    it("draws the glyph black on a light colour and white on any other", () => {
      expect(toSvg(toOrientationIconUrl("fa-leaf", "#ffeb3b"))).toContain(
        'color="#000"',
      );
      expect(toSvg(toOrientationIconUrl("fa-leaf", "#4C75B2"))).toContain(
        'color="#fff"',
      );
      expect(toSvg(toOrientationIconUrl("fa-leaf", "8"))).toContain(
        'color="#fff"',
      );
    });
  });

  describe("given the id of an icon of the app's own", () => {
    it("draws its markup", () => {
      const svg = toSvg(toOrientationIconUrl("mp-hammer-sickle"));

      expect(svg).toContain(ORIENTATION_ICONS["mp-hammer-sickle"].body);
      expect(svg).toContain('viewBox="0 0 512 512"');
    });
  });

  describe("given an id with spaces around it", () => {
    it("reads the id", () => {
      expect(toOrientationIconUrl("  fa-leaf\n")).toBe(
        toOrientationIconUrl("fa-leaf"),
      );
    });
  });

  describe("given anything that is not an id of the set", () => {
    it.each([
      undefined,
      "",
      "fa-unknown",
      "leaf",
      "https://example.com/leaf.svg",
      "toString",
      "__proto__",
    ])("gives nothing for %j", (value) => {
      expect(toOrientationIconUrl(value)).toBeUndefined();
    });
  });

  describe("given every icon of the set", () => {
    it("gives a well-formed SVG for each", () => {
      const parser = new DOMParser();

      for (const id of Object.keys(ORIENTATION_ICONS)) {
        const svg = toSvg(toOrientationIconUrl(id));
        const document = parser.parseFromString(svg, "image/svg+xml");

        expect([id, document.querySelector("parsererror")]).toEqual([id, null]);
      }
    });
  });
});
