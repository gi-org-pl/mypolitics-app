import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CANVAS_SURVEY } from "../ResultModuleCanvas.fixtures";
import { getCanvasModules } from "../utils/getCanvasModules";
import { CanvasHeader } from "./CanvasHeader";

const { header } = getCanvasModules(CANVAS_SURVEY);

const renderHeader = (isSelected: boolean, notice?: string) => {
  const onSelect = vi.fn();
  const view = renderWithI18n(
    <CanvasHeader
      moduleId="h1"
      resolved={header?.resolved}
      name="Nagłówek"
      notice={notice}
      isSelected={isSelected}
      onSelect={onSelect}
    />,
  );

  return { ...view, onSelect };
};

describe("<CanvasHeader />", () => {
  describe("given the sample result", () => {
    it("draws the result header without tabs, with its gear", () => {
      const { onSelect, container } = renderHeader(false);

      expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
      expect(screen.queryByRole("tablist")).toBeNull();
      expect(container.querySelector(`[${EDITOR_ENTITY_ATTRIBUTE}="h1"]`)).toBe(
        screen.getByRole("group", { name: "Nagłówek" }),
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Ustawienia modułu: Nagłówek" }),
      );

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });

  describe("while its settings are open, and listed as missing something", () => {
    it("is outlined, and says what it is missing", () => {
      const { container } = renderHeader(true, "Brakuje: wybierz orientacje");

      expect((container.firstElementChild as HTMLElement).className).toContain(
        "ring-2",
      );
      expect(screen.getByText("Brakuje: wybierz orientacje")).toBeTruthy();
    });
  });

  describe("given a header that points at nothing", () => {
    it("draws the header with no match", () => {
      renderWithI18n(
        <CanvasHeader
          moduleId="h1"
          name="Nagłówek"
          isSelected={false}
          onSelect={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Brak dopasowania" }),
      ).toBeTruthy();
    });
  });
});
