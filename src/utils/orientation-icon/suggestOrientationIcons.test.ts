import { describe, expect, it } from "vitest";

import { ORIENTATION_ICON_SUGGESTIONS } from "@/constants/orientation-icon/orientationIconGroups";

import { isOrientationIconId } from "./isOrientationIconId";
import { suggestOrientationIcons } from "./suggestOrientationIcons";

describe("suggestOrientationIcons()", () => {
  describe("given a name an icon is called by", () => {
    it.each([
      ["Socjalizm", "mp-hammer-sickle"],
      ["Pacyfizm", "fa-peace"],
      ["Rowerzysta", "fa-bicycle"],
      ["Ekologia", "fa-leaf"],
    ])("puts an icon of the name %s first or near it", (name, icon) => {
      expect(suggestOrientationIcons(name).slice(0, 3)).toContain(icon);
    });
  });

  describe("given the name in another form of the word", () => {
    it("still finds the icon", () => {
      expect(suggestOrientationIcons("Liberalny konserwatyzm")).toContain(
        "fa-feather-pointed",
      );
    });
  });

  describe("given any name", () => {
    it.each(["Socjalizm", "Miasto", "Partia Zielonych", "Wolny rynek"])(
      "gives icons of the set, each once, at most six, for %s",
      (name) => {
        const icons = suggestOrientationIcons(name);

        expect(icons.every(isOrientationIconId)).toBe(true);
        expect(new Set(icons).size).toBe(icons.length);
        expect(icons.length).toBeLessThanOrEqual(ORIENTATION_ICON_SUGGESTIONS);
      },
    );
  });

  describe("given a name nothing fits", () => {
    it.each(["", "Xyz", "  "])("gives none for %j", (name) => {
      expect(suggestOrientationIcons(name)).toEqual([]);
    });
  });
});
