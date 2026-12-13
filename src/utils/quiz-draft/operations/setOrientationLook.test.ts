import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setOrientationLook } from "./setOrientationLook";

const FIGURE: AvatarConfig = {
  style: "04",
  symbol: "rose",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const draftWith = (config: QuizDraft["orientations"][number]["config"]) => {
  const draft = createTestDraft();

  return {
    ...draft,
    orientations: draft.orientations.map((item) =>
      item.id === ORIENTATION_A
        ? { ...item, config: [...item.config, ...config] }
        : item,
    ),
  };
};
const configOf = (draft: QuizDraft) =>
  draft.orientations.find(({ id }) => id === ORIENTATION_A)?.config ?? [];
const keysOf = (draft: QuizDraft) => configOf(draft).map(({ key }) => key);

const STORED = [
  { key: "icon", value: "fa-dove" },
  { key: "avatar.style", value: "01" },
  { key: "avatar.emoji", value: "🚲" },
  { key: "image", value: "https://example.org/logo.png" },
];

describe("setOrientationLook()", () => {
  describe("given the avatar", () => {
    it("writes its keys and drops the icon", () => {
      const next = setOrientationLook(draftWith(STORED), ORIENTATION_A, {
        look: "avatar",
        avatar: FIGURE,
        icon: "",
        party: "",
        name: "Róża",
      });

      expect(configOf(next)).toContainEqual({
        key: "avatar.style",
        value: "04",
      });
      expect(keysOf(next)).not.toContain("icon");
      expect(keysOf(next)).not.toContain("avatar.emoji");
      expect(keysOf(next)).toContain("image");
    });
  });

  describe("given the icon", () => {
    it("writes it and drops every avatar key, keeping the image behind it", () => {
      const next = setOrientationLook(draftWith(STORED), ORIENTATION_A, {
        look: "icon",
        avatar: FIGURE,
        icon: "fa-leaf",
        party: "",
        name: "Ekologia",
      });

      expect(configOf(next)).toContainEqual({ key: "icon", value: "fa-leaf" });
      expect(keysOf(next).filter((key) => key.startsWith("avatar."))).toEqual(
        [],
      );
      expect(keysOf(next)).toContain("image");
    });

    it("writes the best match for the name for an icon never chosen", () => {
      const next = setOrientationLook(draftWith([]), ORIENTATION_A, {
        look: "icon",
        avatar: FIGURE,
        icon: "",
        party: "",
        name: "Niskie podatki",
      });

      expect(configOf(next)).toContainEqual({ key: "icon", value: "fa-coins" });
    });
  });

  describe("given the own look", () => {
    it("drops the icon and the drawing, so the emoji or the image is drawn again", () => {
      const next = setOrientationLook(draftWith(STORED), ORIENTATION_A, {
        look: "own",
        avatar: FIGURE,
        icon: "fa-dove",
        party: "",
        name: "Rower",
      });

      expect(keysOf(next)).not.toContain("icon");
      expect(keysOf(next)).not.toContain("avatar.style");
      expect(keysOf(next)).toEqual(
        expect.arrayContaining(["avatar.emoji", "image"]),
      );
    });
  });

  describe("given the party look", () => {
    it("writes the logo as the image and drops the icon and the drawing", () => {
      const next = setOrientationLook(draftWith(STORED), ORIENTATION_A, {
        look: "party",
        avatar: FIGURE,
        icon: "fa-dove",
        party:
          "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
        name: "Razem",
      });

      expect(configOf(next)).toContainEqual({
        key: "image",
        value:
          "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
      });
      expect(keysOf(next)).not.toContain("icon");
      expect(keysOf(next).filter((key) => key.startsWith("avatar."))).toEqual(
        [],
      );
    });
  });

  describe("given the own image after a party logo replaced it", () => {
    it("writes the image it came with back", () => {
      const next = setOrientationLook(
        draftWith([
          {
            key: "image",
            value:
              "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          },
        ]),
        ORIENTATION_A,
        {
          look: "own",
          avatar: FIGURE,
          icon: "",
          party:
            "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp",
          own: { kind: "image", address: "https://example.org/logo.png" },
          name: "Razem",
        },
      );

      expect(configOf(next)).toContainEqual({
        key: "image",
        value: "https://example.org/logo.png",
      });
    });
  });
});
