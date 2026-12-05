import { describe, expect, it } from "vitest";

import { ORIENTATION_KIND_ICONS } from "@/constants/orientation-kind-icons";
import { ORIENTATION_KINDS } from "@/constants/quiz-draft";

import { getOrientationKindIcon } from "./getOrientationKindIcon";

const kinds = {
  idea: { label: { id: "Idea" }, plural: { id: "Idee" }, icon: "bulb" },
  odd: { label: { id: "Odd" }, plural: { id: "Odd" }, icon: "missing" },
  other: { label: { id: "Inne" }, plural: { id: "Inne" }, icon: "dots" },
};
const icons = { bulb: "bulb.svg", dots: "dots.svg" };

describe("getOrientationKindIcon()", () => {
  describe("given a kind whose icon is in the set", () => {
    it("returns that icon", () => {
      expect(getOrientationKindIcon("idea", kinds, icons)).toBe("bulb.svg");
    });
  });

  describe("given an unknown kind, or a kind naming an unknown icon", () => {
    it("returns the fallback icon", () => {
      expect(getOrientationKindIcon("newer", kinds, icons)).toBe("dots.svg");
      expect(getOrientationKindIcon("odd", kinds, icons)).toBe("dots.svg");
    });
  });

  describe("given the app's tables", () => {
    it("has an icon for every kind", () => {
      for (const [kind, { icon }] of Object.entries(ORIENTATION_KINDS)) {
        expect(getOrientationKindIcon(kind)).toBe(ORIENTATION_KIND_ICONS[icon]);
      }
      expect(Object.keys(ORIENTATION_KINDS)).toHaveLength(9);
    });
  });
});
