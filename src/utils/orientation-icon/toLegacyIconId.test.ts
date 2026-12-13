import { describe, expect, it } from "vitest";

import { LEGACY_ORIENTATION_ICONS } from "@/constants/orientation-icon/legacyOrientationIcons";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";

import { toLegacyIconId } from "./toLegacyIconId";

describe("toLegacyIconId()", () => {
  describe("given the address of an icon of the identity quiz", () => {
    it.each([
      "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/progresywizm.svg",
      "https://files.mypolitics.pl/frontend/public/icons/v2/progresywizm.svg",
      "https://fra1.digitaloceanspaces.com/orlow/frontend/public/icons/v2/progresywizm.svg?v=2",
    ])("gives the icon of the set for %s", (address) => {
      expect(toLegacyIconId(address)).toBe("fa-arrow-trend-up");
    });
  });

  describe("given any other address", () => {
    it.each([
      undefined,
      "",
      "fa-leaf",
      "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/razem.png",
      "https://example.com/frontend/public/icons/v2/progresywizm.svg",
    ])("gives nothing for %j", (address) => {
      expect(toLegacyIconId(address)).toBeUndefined();
    });
  });

  it("names only icons of the set", () => {
    for (const icon of Object.values(LEGACY_ORIENTATION_ICONS)) {
      expect(Object.hasOwn(ORIENTATION_ICONS, icon)).toBe(true);
    }
  });
});
