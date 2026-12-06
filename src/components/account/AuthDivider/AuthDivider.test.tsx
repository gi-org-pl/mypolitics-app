import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthDivider } from "./AuthDivider";

describe("AuthDivider", () => {
  describe("given the divider", () => {
    it("draws the word between two lines, hidden from screen readers", () => {
      const { container } = renderWithI18n(<AuthDivider />);

      expect(screen.getByText("lub")).toBeInTheDocument();
      expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    });
  });
});
