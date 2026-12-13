import { describe, expect, it } from "vitest";

import type { OrientationDraft } from "@/types/quiz-draft";

import { getUsedOrientationIcons } from "./getUsedOrientationIcons";

const orientation = (
  id: string,
  name: string,
  config: OrientationDraft["config"],
): OrientationDraft => ({
  id,
  kind: "idea",
  position: 0,
  linkedOrientationIds: [],
  config,
  copies: [{ key: "name", lang: "pl", value: name }],
});

describe("getUsedOrientationIcons()", () => {
  describe("given orientations drawn with icons, avatars, images and nothing", () => {
    const orientations = [
      orientation("a", "Pokój", [{ key: "icon", value: "fa-dove" }]),
      orientation("b", "Las", [{ key: "icon", value: "fa-leaf" }]),
      orientation("c", "Park", [{ key: "icon", value: "fa-leaf" }]),
      orientation("d", "Bank", [
        { key: "icon", value: "fa-coins" },
        { key: "avatar.style", value: "01" },
      ]),
      orientation("e", "Partia", [
        { key: "image", value: "https://example.org/a.png" },
      ]),
      orientation("f", "Rowerzysta", []),
    ];

    it("gives the icon each of the others is drawn with, each once - the one that fits the name for an orientation with no look of its own", () => {
      expect(getUsedOrientationIcons(orientations, "a", "pl")).toEqual([
        "fa-leaf",
        "fa-bicycle",
      ]);
      expect(getUsedOrientationIcons(orientations, undefined, "pl")).toEqual([
        "fa-dove",
        "fa-leaf",
        "fa-bicycle",
      ]);
    });
  });
});
