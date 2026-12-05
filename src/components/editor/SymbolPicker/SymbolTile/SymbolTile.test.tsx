import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SymbolTile } from "./SymbolTile";
import type { SymbolTileProps } from "./SymbolTile.types";

const renderTile = (props: Partial<SymbolTileProps> = {}) => {
  const onChoose = vi.fn();

  renderWithI18n(
    <SymbolTile
      symbol="rose"
      label="róża"
      isChosen={false}
      isUsed={false}
      onChoose={onChoose}
      {...props}
    />,
  );

  return onChoose;
};
const getTile = () => screen.getByRole("button");

describe("<SymbolTile />", () => {
  describe("given a symbol", () => {
    it("is a button named by the symbol, with its drawing as decoration", () => {
      renderTile();

      expect(getTile()).toHaveAccessibleName("róża");
      expect(getTile()).toHaveAttribute("aria-pressed", "false");
      expect(getTile().querySelector("img")).toHaveAttribute("alt", "");
      expect(getTile().querySelector("img")?.getAttribute("src")).toMatch(
        /^data:image\/svg\+xml,/,
      );
    });
  });

  describe("given it is chosen", () => {
    it("is pressed, with a dark edge, and not faded", () => {
      renderTile({ isChosen: true, isUsed: true });

      expect(getTile()).toHaveAttribute("aria-pressed", "true");
      expect(getTile()).toHaveClass("border-2", "border-gi-primary");
      expect(getTile().querySelector("img")).not.toHaveClass("opacity-40");
    });
  });

  describe("given another orientation has it", () => {
    it("is faded and says so", () => {
      renderTile({ isUsed: true });

      expect(getTile()).toHaveAccessibleName("róża (ma go inna orientacja)");
      expect(getTile().querySelector("img")).toHaveClass("opacity-40");
    });
  });

  describe("when pressed", () => {
    it("hands its symbol on", () => {
      const onChoose = renderTile();

      fireEvent.click(getTile());

      expect(onChoose).toHaveBeenCalledWith("rose");
    });
  });
});
