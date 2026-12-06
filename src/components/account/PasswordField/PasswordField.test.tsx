import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PasswordField } from "./PasswordField";

describe("PasswordField", () => {
  describe("given the field", () => {
    it("hides the password and asks for the saved one", () => {
      renderWithI18n(
        <PasswordField label="Hasło" value="sekret" onValueChange={vi.fn()} />,
      );

      const input = screen.getByLabelText("Hasło");
      expect(input).toHaveAttribute("type", "password");
      expect(input).toHaveAttribute("autocomplete", "current-password");
    });

    it("asks the browser for a new password when it sets one", () => {
      renderWithI18n(
        <PasswordField label="Hasło" value="" isNew onValueChange={vi.fn()} />,
      );

      expect(screen.getByLabelText("Hasło")).toHaveAttribute(
        "autocomplete",
        "new-password",
      );
    });
  });

  describe("when the eye is pressed", () => {
    it("shows the password, and hides it on the next press", () => {
      renderWithI18n(
        <PasswordField label="Hasło" value="sekret" onValueChange={vi.fn()} />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Pokaż hasło" }));

      expect(screen.getByLabelText("Hasło")).toHaveAttribute("type", "text");

      fireEvent.click(screen.getByRole("button", { name: "Ukryj hasło" }));

      expect(screen.getByLabelText("Hasło")).toHaveAttribute(
        "type",
        "password",
      );
    });
  });

  describe("given an error", () => {
    it("shows it under the field", () => {
      renderWithI18n(
        <PasswordField
          label="Hasło"
          value=""
          error="Wpisz hasło."
          onValueChange={vi.fn()}
        />,
      );

      expect(screen.getByLabelText("Hasło")).toHaveAccessibleDescription(
        "Wpisz hasło.",
      );
    });
  });
});
