import { describe, expect, it } from "vitest";

import type { OrientationDraft } from "@/types/quiz-draft";

import { getUsedAvatarSymbols } from "./getUsedAvatarSymbols";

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

describe("getUsedAvatarSymbols()", () => {
  describe("given orientations drawn in different ways", () => {
    const orientations = [
      orientation("a", "Rowerzysta", [{ key: "avatar.style", value: "05" }]),
      orientation("b", "Europejczyk", [
        { key: "avatar.style", value: "01" },
        { key: "avatar.symbol", value: "rose" },
      ]),
      orientation("c", "Kierowca", [{ key: "avatar.emoji", value: "🚗" }]),
      orientation("d", "Partia", [
        { key: "image", value: "https://x.pl/a.png" },
      ]),
      orientation("e", "Róża", [
        { key: "avatar.style", value: "05" },
        { key: "avatar.symbol", value: "rose" },
      ]),
    ];

    it("lists the symbols of the drawn avatars once, a symbol never chosen as the name's match", () => {
      expect(getUsedAvatarSymbols(orientations, undefined, "pl")).toEqual([
        "fa-bicycle",
        "mp-rose",
      ]);
    });

    it("leaves out the orientation being edited", () => {
      expect(getUsedAvatarSymbols(orientations, "a", "pl")).toEqual([
        "mp-rose",
      ]);
    });
  });

  describe("given an orientation without a name in the language", () => {
    it("reads its symbol as the default one", () => {
      const nameless: OrientationDraft = {
        ...orientation("a", "", [{ key: "avatar.style", value: "05" }]),
        copies: [],
      };

      expect(getUsedAvatarSymbols([nameless], undefined, "pl")).toHaveLength(1);
    });
  });
});
