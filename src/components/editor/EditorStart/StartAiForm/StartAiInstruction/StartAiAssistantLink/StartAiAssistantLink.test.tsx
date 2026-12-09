import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiAssistantLink } from "./StartAiAssistantLink";

describe("<StartAiAssistantLink />", () => {
  describe("given an assistant", () => {
    it("links to its chat in a new tab, without handing it this page", () => {
      renderWithI18n(
        <StartAiAssistantLink name="Claude" url="https://claude.ai/new" />,
      );

      const link = screen.getByRole("link", {
        name: "Otwórz Claude w nowej karcie",
      });

      expect(link).toHaveAttribute("href", "https://claude.ai/new");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveTextContent("Otwórz Claude");
    });
  });
});
