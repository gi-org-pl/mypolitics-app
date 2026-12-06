import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuarterNamesRow } from "./QuarterNamesRow";

const renderRow = (
  props: Partial<Parameters<typeof QuarterNamesRow>[0]> = {},
) => {
  const handlers = {
    onNameChange: vi.fn(),
    onShortNameChange: vi.fn(),
    onFocus: vi.fn(),
  };

  renderWithI18n(
    <QuarterNamesRow
      heading="Lewa góra"
      color="#112233"
      name="Miasto pieszych"
      shortName="Piesi"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<QuarterNamesRow />", () => {
  describe("given the names of a corner", () => {
    it("is a group named by its heading", () => {
      renderRow();

      expect(screen.getByRole("group", { name: "Lewa góra" })).toBeTruthy();
    });

    it("names the two inputs after the heading and shows their texts", () => {
      renderRow();

      const full = screen.getByRole("textbox", {
        name: "Lewa góra: pełna nazwa",
      });
      const short = screen.getByRole("textbox", {
        name: "Lewa góra: krótka nazwa",
      });

      expect(full).toHaveValue("Miasto pieszych");
      expect(full).toHaveAttribute("placeholder", "Pełna nazwa");
      expect(short).toHaveValue("Piesi");
      expect(short).toHaveAttribute("placeholder", "Krótka");
    });
  });

  describe("when a name is typed", () => {
    it("hands the full and the short one on separately", () => {
      const { onNameChange, onShortNameChange } = renderRow();

      fireEvent.change(
        screen.getByRole("textbox", { name: "Lewa góra: pełna nazwa" }),
        { target: { value: "Pełna" } },
      );
      fireEvent.change(
        screen.getByRole("textbox", { name: "Lewa góra: krótka nazwa" }),
        { target: { value: "Krótka" } },
      );

      expect(onNameChange).toHaveBeenCalledWith("Pełna");
      expect(onShortNameChange).toHaveBeenCalledWith("Krótka");
    });
  });

  describe("when an input inside gets the focus", () => {
    it("reports it", () => {
      const { onFocus } = renderRow();

      fireEvent.focus(
        screen.getByRole("textbox", { name: "Lewa góra: krótka nazwa" }),
      );

      expect(onFocus).toHaveBeenCalled();
    });
  });
});
