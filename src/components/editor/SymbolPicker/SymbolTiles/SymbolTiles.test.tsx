import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SymbolTiles } from "./SymbolTiles";

describe("<SymbolTiles />", () => {
  describe("given symbols", () => {
    it("draws a tile for each in order, named in the language of the reader, the chosen and the used marked", () => {
      renderWithI18n(
        <SymbolTiles
          symbols={["leaf", "bicycle", "bus"]}
          value="bicycle"
          usedSymbols={["bus"]}
          onChoose={vi.fn()}
        />,
      );

      const tiles = screen.getAllByRole("button");

      expect(tiles.map((tile) => tile.getAttribute("title"))).toEqual([
        "liść",
        "rower",
        "autobus",
      ]);
      expect(tiles[1]).toHaveAttribute("aria-pressed", "true");
      expect(tiles[2]).toHaveAccessibleName("autobus (ma go inna orientacja)");
    });
  });
});
