import { describe, expect, it } from "vitest";

import type { OrientationDraft } from "@/types/quiz-draft";

import { getUsedOrientationIcons } from "./getUsedOrientationIcons";

const orientation = (
  id: string,
  config: OrientationDraft["config"],
): OrientationDraft => ({
  id,
  kind: "idea",
  position: 0,
  linkedOrientationIds: [],
  config,
  copies: [],
});

describe("getUsedOrientationIcons()", () => {
  describe("given orientations drawn with icons, avatars and images", () => {
    it("gives the icons of the others drawn with them, each once", () => {
      const orientations = [
        orientation("a", [{ key: "icon", value: "fa-dove" }]),
        orientation("b", [{ key: "icon", value: "fa-leaf" }]),
        orientation("c", [{ key: "icon", value: "fa-leaf" }]),
        orientation("d", [
          { key: "icon", value: "fa-coins" },
          { key: "avatar.style", value: "01" },
        ]),
        orientation("e", [{ key: "icon", value: "not-an-icon" }]),
        orientation("f", [
          { key: "image", value: "https://example.org/a.png" },
        ]),
      ];

      expect(getUsedOrientationIcons(orientations, "a")).toEqual(["fa-leaf"]);
      expect(getUsedOrientationIcons(orientations, undefined)).toEqual([
        "fa-dove",
        "fa-leaf",
      ]);
    });
  });
});
