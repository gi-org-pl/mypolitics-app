import { describe, expect, it } from "vitest";

import { ORIENTATION_ICON_BOXES } from "@/constants/orientation-icon/orientationIconBoxes";
import {
  ORIENTATION_ICON_FILL,
  ORIENTATION_ICON_SIZE,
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

    it("draws it white on a square of the size of the largest disc", () => {
      const svg = toSvg(url);

      expect(svg).toContain(`width="${ORIENTATION_ICON_SIZE}"`);
      expect(svg).toContain(`height="${ORIENTATION_ICON_SIZE}"`);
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
    it("centres the icon's own shape on its square and gives its longer side the same share of it", () => {
      for (const [id, [x, y, width, height]] of Object.entries(
        ORIENTATION_ICON_BOXES,
      )) {
        const [left, top, side] = (
          toSvg(toOrientationIconUrl(id)).match(/viewBox="([^"]+)"/)?.[1] ?? ""
        )
          .split(" ")
          .map(Number);

        expect([id, Math.abs(left + side / 2 - (x + width / 2)) < 0.2]).toEqual(
          [id, true],
        );
        expect([id, Math.abs(top + side / 2 - (y + height / 2)) < 0.2]).toEqual(
          [id, true],
        );
        expect([
          id,
          Math.abs(Math.max(width, height) / side - ORIENTATION_ICON_FILL) <
            0.001,
        ]).toEqual([id, true]);
      }
    });

    it("has a box for each", () => {
      expect(Object.keys(ORIENTATION_ICON_BOXES).sort()).toEqual(
        Object.keys(ORIENTATION_ICONS).sort(),
      );
    });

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
