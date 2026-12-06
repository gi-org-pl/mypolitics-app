import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartnersListToggle } from "./PartnersListToggle";

describe("<PartnersListToggle />", () => {
  describe("given a collapsed wall", () => {
    it("offers all the organisations with their number", () => {
      renderWithI18n(
        <PartnersListToggle
          total={33}
          isExpanded={false}
          controlsIds="partners media"
          onToggle={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", {
        name: "Pokaż wszystkie (33)",
      });

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveAttribute("aria-controls", "partners media");
    });
  });

  describe("given an open wall", () => {
    it("offers to collapse it", () => {
      renderWithI18n(
        <PartnersListToggle
          total={33}
          isExpanded
          controlsIds="partners media"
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
        <PartnersListToggle
          total={33}
          isExpanded={false}
          controlsIds="partners media"
          onToggle={onToggle}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
