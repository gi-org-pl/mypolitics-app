import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useSymbolPickerView } from "./useSymbolPickerView";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useSymbolPickerView()", () => {
  describe("at first", () => {
    it("searches nothing, in every category, with the four categories named and the suggestions of the name", () => {
      const { result } = renderHook(() => useSymbolPickerView("Rowerzysta"), {
        wrapper,
      });

      expect(result.current.search).toBe("");
      expect(result.current.category).toBeUndefined();
      expect(result.current.categories.map(({ label }) => label)).toEqual([
        "Polityka i państwo",
        "Wartości",
        "Społeczeństwo i praca",
        "Natura, klimat, transport",
      ]);
      expect(result.current.shown).toHaveLength(64);
      expect(result.current.suggested[0]).toBe("bicycle");
    });
  });

  describe("when a category is chosen and a search typed", () => {
    it("narrows the symbols, and leaves out the suggestions while searching", () => {
      const { result } = renderHook(() => useSymbolPickerView("Rowerzysta"), {
        wrapper,
      });

      act(() => result.current.setCategory("nature"));
      expect(result.current.shown).toHaveLength(18);

      act(() => result.current.setSearch("rower"));
      expect(result.current.shown).toEqual(["bicycle"]);
      expect(result.current.suggested).toEqual([]);
    });
  });
});
