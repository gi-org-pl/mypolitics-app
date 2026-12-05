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
    });
  });
});
