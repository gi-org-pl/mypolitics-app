import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SymbolResults } from "./SymbolResults";

describe("<SymbolResults />", () => {
  describe("given symbols", () => {
    it("shows them as a group, the chosen one pressed", () => {
      renderWithI18n(
        <SymbolResults
          search=""
          symbols={["rose", "leaf"]}
          value="leaf"
          usedSymbols={[]}
          onChoose={vi.fn()}
        />,
      );

      expect(screen.getByRole("group", { name: "Symbole" })).toBeVisible();
      expect(screen.getByRole("button", { name: "liść" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  describe("given no symbols left by the search", () => {
    it("says that nothing matches what was searched for", () => {
      renderWithI18n(
        <SymbolResults
          search="  zebra "
          symbols={[]}
          usedSymbols={[]}
          onChoose={vi.fn()}
        />,
      );

      expect(
        screen.getByText("Żaden symbol nie pasuje do „zebra”."),
      ).toBeVisible();
      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });
});
