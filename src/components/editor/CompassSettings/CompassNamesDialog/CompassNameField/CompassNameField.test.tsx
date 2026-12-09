import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassNameField } from "./CompassNameField";

describe("<CompassNameField />", () => {
  describe("given a label and a value", () => {
    it("is an input named by the label", () => {
      renderWithI18n(
        <CompassNameField label="Środek" value="Centrum" onChange={vi.fn()} />,
      );

      const input = screen.getByRole("textbox", { name: "Środek" });

      expect(input).toHaveValue("Centrum");
      expect(input).toHaveAttribute("placeholder", "Nazwa");
    });
  });

  describe("when a text is typed", () => {
    it("hands the text on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <CompassNameField label="Środek" value="" onChange={onChange} />,
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Środek" }), {
        target: { value: "Rynek" },
      });

      expect(onChange).toHaveBeenCalledWith("Rynek");
    });
  });
});
