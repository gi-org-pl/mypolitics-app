import { describe, expect, it } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { ORIENTATION_ICON_TERMS } from "@/constants/orientation-icon/orientationIconTerms";

import { findOrientationIcons } from "./findOrientationIcons";

describe("findOrientationIcons()", () => {
  describe("given no search and no group", () => {
    it("gives every icon of the set once", () => {
      const icons = findOrientationIcons("", undefined, "pl");

      expect(icons).toHaveLength(Object.keys(ORIENTATION_ICONS).length);
      expect(new Set(icons).size).toBe(icons.length);
    });

    it("lists the groups in order and the icons of a group by name", () => {
      const politics = findOrientationIcons("", "politics", "pl");
      const names = politics.map((id) => ORIENTATION_ICON_TERMS[id].pl[0]);

      expect(names).toEqual(
        [...names].sort((first, second) => first.localeCompare(second, "pl")),
      );
      expect(findOrientationIcons("", undefined, "pl")[0]).toBe(politics[0]);
    });
  });

  describe("given a search", () => {
    it("finds an icon by its Polish name, letter case and diacritics ignored", () => {
      expect(findOrientationIcons("GOLAB", undefined, "pl")).toContain(
        "fa-dove",
      );
    });

    it("finds an icon by its English words, whatever the reader's language", () => {
      expect(findOrientationIcons("justice", undefined, "pl")).toContain(
        "fa-scale-balanced",
      );
      expect(findOrientationIcons("sprawiedliwość", undefined, "en")).toContain(
        "fa-scale-balanced",
      );
    });

    it("finds the app's own icons too", () => {
      expect(findOrientationIcons("sierp", undefined, "pl")).toEqual([
        "mp-hammer-sickle",
      ]);
    });

    it("finds nothing for words no icon has", () => {
      expect(findOrientationIcons("qwerty", undefined, "pl")).toEqual([]);
    });
  });

  describe("given a group", () => {
    it("keeps the icons of that group only", () => {
      for (const id of findOrientationIcons("", "nature", "pl")) {
        expect(ORIENTATION_ICON_TERMS[id].group).toBe("nature");
      }
    });
  });
});
