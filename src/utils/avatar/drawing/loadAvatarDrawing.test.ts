import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig, AvatarStyle } from "@/types/avatar";

import { drawAvatarStyle01 } from "./drawAvatarStyle01";
import { drawAvatarStyle05 } from "./drawAvatarStyle05";
import { loadAvatarDrawing } from "./loadAvatarDrawing";

const avatar = (style: AvatarStyle, symbol = "leaf"): AvatarConfig => ({
  style,
  symbol,
  preset: "f",
  ...AVATAR_PRESETS.f,
});

describe("loadAvatarDrawing()", () => {
  describe("given an avatar of a style not loaded yet", () => {
    it("gives one promise of its drawing, however often it is asked for", async () => {
      const first = loadAvatarDrawing(avatar("01"), "#4E8EAC");
      const second = loadAvatarDrawing(avatar("01"), "#4E8EAC");

      expect(first).toBeInstanceOf(Promise);
      expect(second).toBe(first);
      expect(await first).toBe(drawAvatarStyle01(avatar("01"), "#4E8EAC"));
    });
  });

  describe("given an avatar drawn before", () => {
    it("gives the drawing at once", async () => {
      const drawn = await loadAvatarDrawing(avatar("01"), "#4E8EAC");

      expect(loadAvatarDrawing(avatar("01"), "#4E8EAC")).toBe(drawn);
    });

    it("draws the same keys in any order as the same avatar", async () => {
      const { parts, colors } = avatar("01");
      const reversed: AvatarConfig = {
        ...avatar("01"),
        parts: Object.fromEntries(Object.entries(parts).reverse()),
        colors: Object.fromEntries(Object.entries(colors).reverse()),
      };

      expect(loadAvatarDrawing(reversed, "#4E8EAC")).toBe(
        await loadAvatarDrawing(avatar("01"), "#4E8EAC"),
      );
    });
  });

  describe("given another avatar of a style already loaded", () => {
    it("draws it at once", async () => {
      await loadAvatarDrawing(avatar("01"), "#4E8EAC");

      expect(loadAvatarDrawing(avatar("01", "rose"), "#4E8EAC")).toBe(
        drawAvatarStyle01(avatar("01", "rose"), "#4E8EAC"),
      );
    });
  });

  describe("given an unknown style", () => {
    it("draws the emblem (05)", async () => {
      const unknown = {
        ...avatar("05"),
        style: "09",
      } as unknown as AvatarConfig;

      expect(await loadAvatarDrawing(unknown, "#4E8EAC")).toBe(
        drawAvatarStyle05(avatar("05"), "#4E8EAC"),
      );
    });
  });

  describe("given more avatars than it keeps", () => {
    it("draws the oldest again when asked, the same", async () => {
      const disc = (index: number) => `#${index.toString(16).padStart(6, "0")}`;
      const oldest = await loadAvatarDrawing(avatar("04"), disc(0));

      for (let index = 1; index <= 500; index++) {
        loadAvatarDrawing(avatar("04"), disc(index));
      }

      expect(loadAvatarDrawing(avatar("04"), disc(0))).toBe(oldest);
    });
  });

  describe("given a style whose chunk fails to load", () => {
    it("fails, and loads it again on the next call", async () => {
      let isOffline = true;

      vi.resetModules();
      vi.doMock("./drawAvatarStyle04", async (importOriginal) => {
        if (isOffline) throw new Error("The chunk did not load.");

        return importOriginal();
      });
      const { loadAvatarDrawing: load } = await import("./loadAvatarDrawing");

      await expect(load(avatar("04"), "#4E8EAC")).rejects.toThrow();

      isOffline = false;
      vi.resetModules();

      expect(await load(avatar("04"), "#4E8EAC")).toContain('fill="#4E8EAC"');
      vi.doUnmock("./drawAvatarStyle04");
    });
  });
});
