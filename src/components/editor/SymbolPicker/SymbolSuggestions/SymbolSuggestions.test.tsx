import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SymbolSuggestions } from "./SymbolSuggestions";

describe("<SymbolSuggestions />", () => {
  describe("given symbols that fit the name", () => {
    it("shows them under a heading naming the orientation and hands a pressed one on", () => {
      const onChoose = vi.fn();

      renderWithI18n(
        <SymbolSuggestions
          name="Rowerzysta"
          symbols={["bicycle", "leaf"]}
          usedSymbols={[]}
          onChoose={onChoose}
        />,
      );

      const group = screen.getByRole("group", {
        name: "Pasujące do nazwy „Rowerzysta”",
      });

      expect(group).toHaveTextContent("Pasujące do nazwy „Rowerzysta”");
      expect(screen.getAllByRole("button")).toHaveLength(2);

      fireEvent.click(screen.getByRole("button", { name: "liść" }));

      expect(onChoose).toHaveBeenCalledWith("leaf");
    });
  });

  describe("given no symbol that fits", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <SymbolSuggestions
          name="Xyz"
          symbols={[]}
          usedSymbols={[]}
          onChoose={vi.fn()}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
