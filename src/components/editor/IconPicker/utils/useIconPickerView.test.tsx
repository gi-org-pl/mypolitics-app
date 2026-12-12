import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";

import { useIconPickerView } from "./useIconPickerView";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useIconPickerView()", () => {
  describe("at first", () => {
    it("searches nothing, in every group, with the groups named and the suggestions of the name", () => {
      const { result } = renderHook(() => useIconPickerView("Rowerzysta"), {
        wrapper,
      });

      expect(result.current.search).toBe("");
      expect(result.current.group).toBeUndefined();
      expect(result.current.groups.map(({ label }) => label)).toEqual([
        "Polityka i państwo",
        "Gospodarka i praca",
        "Społeczeństwo i ludzie",
        "Wartości i wiara",
        "Natura i klimat",
        "Świat i transport",
        "Kultura i czas wolny",
        "Znaki i strzałki",
      ]);
      expect(result.current.shown).toHaveLength(
        Object.keys(ORIENTATION_ICONS).length,
      );
      expect(result.current.suggested[0]).toBe("fa-bicycle");
    });
  });

  describe("when a group is chosen and a search typed", () => {
    it("narrows the icons, and leaves out the suggestions while searching", () => {
      const { result } = renderHook(() => useIconPickerView("Rowerzysta"), {
        wrapper,
      });

      act(() => result.current.setGroup("world"));
      expect(result.current.shown).toContain("fa-bicycle");
      expect(result.current.shown).not.toContain("fa-dove");

      act(() => result.current.setSearch("rower"));
      expect(result.current.shown).toEqual(["fa-bicycle"]);
      expect(result.current.suggested).toEqual([]);
    });
  });
});
