import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ToggleChip } from "./ToggleChip";

describe("<ToggleChip />", () => {
  describe("given an option that is not chosen", () => {
    it("is a button that is not pressed, with its name and count", () => {
      renderWithI18n(
        <ToggleChip
          label="Ideologie"
          count={11}
          isChosen={false}
          onClick={vi.fn()}
        />,
      );

      const chip = screen.getByRole("button", {
        name: "Ideologie (11 quizów)",
      });

      expect(chip).toHaveAttribute("aria-pressed", "false");
      expect(chip).toHaveClass("bg-white");
      expect(chip.querySelector("[style]")).toBeNull();
    });
  });

  describe("given a chosen option", () => {
    it("is pressed, filled and checked", () => {
      renderWithI18n(
        <ToggleChip label="Tożsamość" count={2} isChosen onClick={vi.fn()} />,
      );

      const chip = screen.getByRole("button", { name: "Tożsamość (2 quizy)" });

      expect(chip).toHaveAttribute("aria-pressed", "true");
      expect(chip).toHaveClass("bg-gi-primary");
      expect(chip.querySelector("[style]")).not.toBeNull();
    });
  });

  describe("given an option without a count", () => {
    it("shows the name alone", () => {
      renderWithI18n(
        <ToggleChip label="Najnowsze" isChosen={false} onClick={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Najnowsze" }),
      ).toHaveTextContent(/^Najnowsze$/);
    });
  });

  describe("given an option that cannot be chosen now", () => {
    it("is disabled and faded", () => {
      const onClick = vi.fn();

      renderWithI18n(
        <ToggleChip
          label="Ekologia"
          isChosen={false}
          isDisabled
          onClick={onClick}
        />,
      );

      const chip = screen.getByRole("button", { name: "Ekologia" });

      fireEvent.click(chip);

      expect(chip).toBeDisabled();
      expect(chip).toHaveClass("opacity-40");
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("when it is pressed", () => {
    it("calls back", () => {
      const onClick = vi.fn();

      renderWithI18n(
        <ToggleChip
          label="Partie"
          count={1}
          isChosen={false}
          onClick={onClick}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
