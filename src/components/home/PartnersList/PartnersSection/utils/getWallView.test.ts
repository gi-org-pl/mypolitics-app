import { describe, expect, it } from "vitest";

import type { Partner } from "../../PartnersList.types";
import { getWallView } from "./getWallView";

const toPartners = (count: number): Partner[] =>
  Array.from({ length: count }, (_, index) => ({
    title: `Partner ${index + 1}`,
    logoUrl: `/partner-${index + 1}.png`,
  }));

const toFlags = (view: ReturnType<typeof getWallView>) =>
  view.tiles.map(({ isPhoneHidden, isDesktopHidden }) => [
    isPhoneHidden,
    isDesktopHidden,
  ]);

describe("getWallView()", () => {
  describe("given more logos than either width shows, collapsed", () => {
    const partners = toPartners(24);
    const view = getWallView(partners, { phone: 9, desktop: 18 }, false);

    it("renders the logos of the wider count only", () => {
      expect(view.tiles.map(({ partner }) => partner)).toEqual(
        partners.slice(0, 18),
      );
    });

    it("hides the logos past the phone's count on a phone only", () => {
      expect(toFlags(view).slice(8, 10)).toEqual([
        [false, false],
        [true, false],
      ]);
    });

    it("needs no empty cell when the rows are full", () => {
      expect(view.phoneFillerCount).toBe(0);
      expect(view.desktopFillerCount).toBe(0);
    });
  });

  describe("given the wall is open", () => {
    const partners = toPartners(9);
    const view = getWallView(partners, { phone: 6, desktop: 6 }, true);

    it("shows every logo at every width", () => {
      expect(view.tiles).toHaveLength(9);
      expect(
        toFlags(view)
          .flat()
          .every((isHidden) => !isHidden),
      ).toBe(true);
    });

    it("closes the last row of six with three empty cells", () => {
      expect(view.phoneFillerCount).toBe(0);
      expect(view.desktopFillerCount).toBe(3);
    });
  });

  describe("given fewer logos than the counts", () => {
    it("shows them all and closes the last rows", () => {
      const view = getWallView(toPartners(4), { phone: 9, desktop: 18 }, false);

      expect(view.tiles).toHaveLength(4);
      expect(view.phoneFillerCount).toBe(2);
      expect(view.desktopFillerCount).toBe(2);
    });
  });

  describe("given a phone count above the desktop count", () => {
    it("hides the extra logos from the tablet up only", () => {
      const view = getWallView(toPartners(5), { phone: 4, desktop: 3 }, false);

      expect(toFlags(view)).toEqual([
        [false, false],
        [false, false],
        [false, false],
        [false, true],
      ]);
    });
  });
});
