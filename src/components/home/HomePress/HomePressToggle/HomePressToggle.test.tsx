import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomePressToggle } from "./HomePressToggle";

describe("<HomePressToggle />", () => {
  describe("given the list is short", () => {
    it("offers all publications and says the list is collapsed", () => {
      renderWithI18n(
        <HomePressToggle
          isExpanded={false}
          controlsId="press-list"
          onToggle={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", {
        name: "Wszystkie publikacje",
      });

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveAttribute("aria-controls", "press-list");
    });
  });

  describe("given the list is open", () => {
    it("offers to collapse it and says it is expanded", () => {
      renderWithI18n(
        <HomePressToggle
          isExpanded
          controlsId="press-list"
          onToggle={vi.fn()}
        />,
      );

      expect(screen.getByRole("button", { name: "Zwiń" })).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    });
  });

  describe("when it is clicked", () => {
    it("calls the handler", () => {
      const onToggle = vi.fn();

      renderWithI18n(
        <HomePressToggle
          isExpanded={false}
          controlsId="press-list"
          onToggle={onToggle}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
