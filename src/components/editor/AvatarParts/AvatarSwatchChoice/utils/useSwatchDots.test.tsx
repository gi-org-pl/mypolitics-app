import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { useSwatchDots } from "./useSwatchDots";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const render = (slot: string, config: AvatarConfig = FIGURE) =>
  renderHook(() => useSwatchDots(slot, config), { wrapper }).result.current;

describe("useSwatchDots()", () => {
  describe("given a colour the preset sets", () => {
    it("names the row, chooses the preset's swatch and offers a named dot per swatch", () => {
      const { name, chosen, dots } = render("hair");

      expect(name).toBe("Kolor włosów");
      expect(chosen).toBe(AVATAR_PRESETS.m.colors.hair);
      expect(dots.map(({ swatch }) => swatch)).toEqual(
        Object.keys(AVATAR_COLOR_SLOTS.hair.swatches),
      );
      expect(dots.every((dot) => dot.name && "base" in dot)).toBe(true);
    });

    it("chooses the avatar's own swatch over the preset's", () => {
      const { chosen } = render("hair", {
        ...FIGURE,
        colors: { ...FIGURE.colors, hair: "grey" },
      });

      expect(chosen).toBe("grey");
    });
  });

  describe("given a colour the preset does not set", () => {
    it("leads with no colour of its own, chosen until a swatch is", () => {
      const { chosen, dots } = render("collar");

      expect(chosen).toBe("default");
      expect(dots[0]).toEqual({
        swatch: "default",
        name: "Bez własnego koloru",
      });
      expect(dots).toHaveLength(
        Object.keys(AVATAR_COLOR_SLOTS.collar.swatches).length + 1,
      );
    });
  });
});
