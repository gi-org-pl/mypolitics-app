import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SpecialTagBadge } from "./SpecialTagBadge";

describe("<SpecialTagBadge />", () => {
  describe("given a special tag", () => {
    it("shows its name in the language of the page", () => {
      renderWithI18n(<SpecialTagBadge tag="featured" />);

      expect(screen.getByText("Wyróżnione")).toBeInTheDocument();
    });
  });
});
