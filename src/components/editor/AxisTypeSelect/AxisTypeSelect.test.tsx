import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisTypeSelect } from "./AxisTypeSelect";

describe("<AxisTypeSelect />", () => {
  describe("given the kind of an axis", () => {
    it("is a radio group of the three kinds with that one checked", () => {
      renderWithI18n(<AxisTypeSelect value="compass_y" onChange={vi.fn()} />);

      expect(screen.getByRole("radiogroup", { name: "Typ osi" })).toBeVisible();
      expect(screen.getAllByRole("radio")).toHaveLength(3);
      expect(
        screen.getByRole("radio", { name: "Pionowa w kompasie" }),
      ).toHaveAttribute("aria-checked", "true");
      expect(screen.getByRole("radio", { name: "Zwykła oś" })).toHaveAttribute(
        "aria-checked",
        "false",
      );
    });
  });

  describe("when another kind is pressed", () => {
    it("hands it on", () => {
      const onChange = vi.fn();
      renderWithI18n(<AxisTypeSelect value="regular" onChange={onChange} />);

      fireEvent.click(
        screen.getByRole("radio", { name: "Pozioma w kompasie" }),
      );

      expect(onChange).toHaveBeenCalledWith("compass_x");
    });
  });

  describe("given it is disabled", () => {
    it("takes no other kind", () => {
      const onChange = vi.fn();
      renderWithI18n(
        <AxisTypeSelect value="regular" onChange={onChange} isDisabled />,
      );

      fireEvent.click(
        screen.getByRole("radio", { name: "Pozioma w kompasie" }),
      );

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
