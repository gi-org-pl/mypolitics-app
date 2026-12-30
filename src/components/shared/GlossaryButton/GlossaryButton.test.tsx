import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GlossaryButton } from "./GlossaryButton";

describe("<GlossaryButton />", () => {
  describe("when pressed", () => {
    it("opens the glossary on the full list", () => {
      const open = vi.fn();

      renderWithI18n(
        <GlossaryContext value={open}>
          <GlossaryButton />
        </GlossaryContext>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Słowniczek" }));

      expect(open).toHaveBeenCalledWith();
      expect(
        screen
          .getByRole("button", { name: "Słowniczek" })
          .getAttribute("aria-haspopup"),
      ).toBe("dialog");
      expect(screen.getByRole("button", { name: "Słowniczek" })).toHaveClass(
        "hover:underline",
      );
    });
  });

  describe("given it is compact on a phone", () => {
    it("keeps its name for screen readers and hides the label on a phone only", () => {
      renderWithI18n(
        <GlossaryContext value={vi.fn()}>
          <GlossaryButton isCompactOnPhone />
        </GlossaryContext>,
      );

      const button = screen.getByRole("button", { name: "Słowniczek" });
      expect(button).toHaveClass("w-10", "max-md:hover:bg-gi-ash", "md:w-auto");
      expect(screen.getByText("Słowniczek")).toHaveClass(
        "sr-only",
        "md:not-sr-only",
      );
    });
  });
});
