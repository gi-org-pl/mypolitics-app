import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconSuggestions } from "./IconSuggestions";

describe("<IconSuggestions />", () => {
  describe("given icons that fit the name", () => {
    it("shows them under a heading naming it", () => {
      renderWithI18n(
        <IconSuggestions
          name="Pacyfizm"
          icons={["fa-peace", "fa-dove"]}
          usedIcons={[]}
          onChoose={vi.fn()}
        />,
      );

      const group = screen.getByRole("group", {
        name: "Pasujące do nazwy „Pacyfizm”",
      });

      expect(group).toHaveTextContent("Pasujące do nazwy „Pacyfizm”");
      expect(screen.getAllByRole("button")).toHaveLength(2);
    });
  });

  describe("given none", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <IconSuggestions
          name="Xyz"
          icons={[]}
          usedIcons={[]}
          onChoose={vi.fn()}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
