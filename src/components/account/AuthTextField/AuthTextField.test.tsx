import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthTextField } from "./AuthTextField";

describe("AuthTextField", () => {
  describe("given a label and a value", () => {
    it("labels the input and shows the value", () => {
      renderWithI18n(
        <AuthTextField label="E-mail" value="ala" onValueChange={vi.fn()} />,
      );

      expect(screen.getByLabelText("E-mail")).toHaveValue("ala");
      expect(screen.getByLabelText("E-mail")).not.toHaveAttribute(
        "aria-invalid",
      );
    });
  });

  describe("when the person types", () => {
    it("hands the new value out", () => {
      const onValueChange = vi.fn();
      renderWithI18n(
        <AuthTextField label="E-mail" value="" onValueChange={onValueChange} />,
      );

      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala@" },
      });

      expect(onValueChange).toHaveBeenCalledWith("ala@");
    });
  });

  describe("given an error", () => {
    it("shows it under the field and ties it to the input", () => {
      renderWithI18n(
        <AuthTextField
          label="E-mail"
          value=""
          error="Wpisz adres e-mail."
          onValueChange={vi.fn()}
        />,
      );

      const input = screen.getByLabelText("E-mail");
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription("Wpisz adres e-mail.");
    });
  });

  describe("given a slot at the end", () => {
    it("draws it inside the field", () => {
      renderWithI18n(
        <AuthTextField
          label="Hasło"
          value=""
          rightSlot={<button type="button">Pokaż</button>}
          onValueChange={vi.fn()}
        />,
      );

      expect(screen.getByRole("button", { name: "Pokaż" })).toBeInTheDocument();
    });
  });
});
