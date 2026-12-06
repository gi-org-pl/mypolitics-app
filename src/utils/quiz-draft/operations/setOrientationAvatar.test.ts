import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setOrientationAvatar } from "./setOrientationAvatar";

const emblem: AvatarConfig = {
  style: "05",
  symbol: "bicycle",
  preset: "m",
  parts: {},
  colors: {},
};

const configOf = (draft: QuizDraft, id = ORIENTATION_A) =>
  draft.orientations.find((item) => item.id === id)?.config;

const withConfig = (config: QuizDraft["orientations"][number]["config"]) => {
  const draft = createTestDraft();

  return {
    ...draft,
    orientations: draft.orientations.map((item) =>
      item.id === ORIENTATION_A ? { ...item, config } : item,
    ),
  };
};

describe("setOrientationAvatar()", () => {
  describe("given an orientation without an avatar", () => {
    it("writes the avatar's keys and keeps its other settings", () => {
      const next = setOrientationAvatar(
        createTestDraft(),
        ORIENTATION_A,
        emblem,
      );

      expect(configOf(next)?.slice(0, 4)).toEqual([
        { key: "color", value: "#4E8EAC" },
        { key: "avatar.style", value: "05" },
        { key: "avatar.symbol", value: "bicycle" },
        { key: "avatar.preset", value: "m" },
      ]);
    });

    it("leaves the other orientations as they were", () => {
      const draft = createTestDraft();
      const next = setOrientationAvatar(draft, ORIENTATION_A, emblem);

      expect(configOf(next, ORIENTATION_B)).toBe(
        configOf(draft, ORIENTATION_B),
      );
    });
  });

  describe("given an orientation with an emoji and the parts of another preset", () => {
    it("replaces every avatar key with the new drawing", () => {
      const draft = withConfig([
        { key: "image", value: "https://example.com/logo.png" },
        { key: "avatar.emoji", value: "🚲" },
        { key: "avatar.part.hairBack", value: "bob" },
      ]);
      const figure: AvatarConfig = {
        style: "01",
        symbol: "bicycle",
        preset: "m",
        ...AVATAR_PRESETS.m,
      };
      const config = configOf(
        setOrientationAvatar(draft, ORIENTATION_A, figure),
      );

      expect(config).toContainEqual({
        key: "image",
        value: "https://example.com/logo.png",
      });
      expect(config).toContainEqual({ key: "avatar.style", value: "01" });
      expect(config).toContainEqual({ key: "avatar.part.hair", value: "crop" });
      expect(config?.map(({ key }) => key)).not.toContain("avatar.emoji");
      expect(config?.map(({ key }) => key)).not.toContain(
        "avatar.part.hairBack",
      );
    });
  });

  describe("given an avatar whose symbol was never chosen", () => {
    it("writes no symbol, so the name keeps choosing it", () => {
      const next = setOrientationAvatar(createTestDraft(), ORIENTATION_A, {
        ...emblem,
        symbol: "",
      });

      const keys = configOf(next)?.map(({ key }) => key);

      expect(keys).toContain("avatar.style");
      expect(keys).not.toContain("avatar.symbol");
    });
  });
});
