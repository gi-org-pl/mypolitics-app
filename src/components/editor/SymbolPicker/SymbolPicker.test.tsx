import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SymbolPicker } from "./SymbolPicker";
import type { SymbolPickerProps } from "./SymbolPicker.types";

const PROPS: SymbolPickerProps = {
  name: "Niskie podatki",
  value: "coin",
  usedSymbols: ["chart"],
  onChange: vi.fn(),
};

const renderPicker = (props: Partial<SymbolPickerProps> = {}) => {
  const onChange = vi.fn();
  const view = renderWithI18n(
    <SymbolPicker {...PROPS} onChange={onChange} {...props} />,
  );

  return { ...view, onChange };
};
const suggestions = () =>
  screen.queryByRole("group", { name: /Pasujące do nazwy/ });
const namesIn = (group: HTMLElement | null) =>
  group
    ? within(group)
        .getAllByRole("button")
        .map((tile) => tile.getAttribute("title"))
    : [];
const grid = () => screen.queryByRole("group", { name: "Symbole" });

describe("<SymbolPicker />", () => {
  describe("given an orientation's name", () => {
    it("Suggestions follow the name; the chosen symbol does not change when the name does", () => {
      const { rerender, onChange } = renderPicker();

      expect(namesIn(suggestions())).toEqual([
        "moneta",
        "wykres",
        "waga",
        "dom",
        "fabryka",
        "konstytucja",
      ]);

      rerender(
        <I18nProvider i18n={i18n}>
          <SymbolPicker {...PROPS} name="Rowerzysta" onChange={onChange} />
        </I18nProvider>,
      );

      expect(screen.getByText("Pasujące do nazwy „Rowerzysta”")).toBeTruthy();
      expect(namesIn(suggestions())[0]).toBe("rower");
      expect(onChange).not.toHaveBeenCalled();
      expect(
        within(grid() as HTMLElement).getByRole("button", { name: "moneta" }),
      ).toHaveAttribute("aria-pressed", "true");
    });

    it("suggests nothing for a name no keyword fits", () => {
      renderPicker({ name: "Kot" });

      expect(suggestions()).toBeNull();
    });
  });

  describe("given nothing searched for and every category", () => {
    it("shows the search empty and all 64 symbols", () => {
      renderPicker();

      expect(
        screen.getByRole("searchbox", { name: "Szukaj symbolu" }),
      ).toHaveValue("");
      expect(namesIn(grid())).toHaveLength(64);
      expect(screen.getByRole("button", { name: "Wszystkie" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  describe("when a category is pressed", () => {
    it("shows its symbols only", () => {
      renderPicker();

      fireEvent.click(screen.getByRole("button", { name: "Wartości" }));

      expect(namesIn(grid())).toHaveLength(16);
      expect(namesIn(grid())).toContain("serce");
    });
  });

  describe("when something is searched for", () => {
    it("narrows the symbols by name and hides the suggestions", () => {
      renderPicker();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "flaga" },
      });

      expect(namesIn(grid())).toEqual([
        "flaga UE",
        "flaga PL",
        "flaga (dowolny kolor)",
      ]);
      expect(suggestions()).toBeNull();
    });

    it("says so when nothing matches", () => {
      renderPicker();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: " xyz " },
      });

      expect(grid()).toBeNull();
      expect(
        screen.getByText("Żaden symbol nie pasuje do „xyz”."),
      ).toBeTruthy();
    });
  });

  describe("when a symbol is pressed", () => {
    it("hands it on", () => {
      const { onChange } = renderPicker();

      fireEvent.click(
        within(grid() as HTMLElement).getByRole("button", { name: "róża" }),
      );

      expect(onChange).toHaveBeenCalledWith("rose");
    });
  });

  describe("given symbols other orientations have", () => {
    it("marks them in the name the tile is read out by", () => {
      renderPicker();

      expect(
        within(grid() as HTMLElement).getByRole("button", {
          name: "wykres (ma go inna orientacja)",
        }),
      ).toBeTruthy();
    });
  });
});
